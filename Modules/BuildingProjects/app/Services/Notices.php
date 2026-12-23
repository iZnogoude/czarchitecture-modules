<?php

namespace Modules\BuildingProjects\Services;

use DomainException;
use Illuminate\Support\Facades\Mail;
use InvoiceShelf\Modules\Contracts\Host\CompanyDataReader;
use InvoiceShelf\Modules\Contracts\Host\ModuleAuthorization;
use InvoiceShelf\Modules\Contracts\Host\SettingsStore;
use Modules\BuildingProjects\Mail\NoticeMail;
use Modules\BuildingProjects\Models\Account;
use Modules\BuildingProjects\Models\Document;
use Modules\BuildingProjects\Models\DocumentStep;
use Throwable;

/**
 * Emails that send people to the document. They never carry the file, its amount, what was
 * said about it to a contractor, or a way to answer: that happens in the portals. A failed
 * email never undoes what it announces.
 */
final class Notices
{
    private const ABILITY = 'building-projects:manage-projects';

    /** Value the host gives to every new company: nobody at the company reads it. */
    private const HOST_DEFAULT = 'noreply@invoiceshelf.com';

    private const MAIL_CONFIGURATOR = 'App\Platform\Mail\Contracts\MailConfigurator';

    public function __construct(
        private readonly Customers $customers,
        private readonly CompanyDataReader $host,
        private readonly SettingsStore $settings,
        private readonly ModuleAuthorization $authorization,
    ) {}

    /** Tells the customer or the contractor, once, that a document waits for them. Does nothing on another turn. */
    public function tellTurn(int $documentId, string $user): void
    {
        $document = Document::query()->with(['project.lots', 'currentStep'])->find($documentId);
        $step = $document?->currentStep;
        if ($document === null || $step === null || $step->notified_at !== null) {
            return;
        }
        if ($step->isForCustomer() && $this->customers->portal($document->company_id, $document->project->customer_id)['access'] === 'open') {
            $this->sendToCustomer($document, $step, $user, false);
        } elseif ($step->isForContractor() && $this->contractorAccess($document) === 'open') {
            $this->sendToContractor($document, $step, $user, false);
        }
    }

    /** Tells the contractor of the approval handed to them. */
    public function tellHandover(int $stepId, string $user): void
    {
        $step = DocumentStep::query()->with('document.project.lots')->find($stepId);
        if ($step !== null && in_array($this->contractorAccess($step->document), ['open', 'off_project'], true)) {
            $this->sendToContractor($step->document, $step, $user, false);
        }
    }

    /** Tells the contractor that a document stops. */
    public function tellDropped(int $documentId, string $user): void
    {
        $document = Document::query()->with('project')->find($documentId);
        if ($document?->contractor_id !== null) {
            $this->deliver($document, 'dropped', $user, 'contractor_dropped', []);
        }
    }

    /** The same email, asked for by a member. */
    public function tellAgain(int $company, int $id, string $user): void
    {
        $document = Document::query()->where('company_id', $company)->with(['project.lots', 'currentStep', 'steps'])->findOrFail($id);
        if ($document->project->archived_at !== null) {
            throw new DomainException('project_archived');
        }
        if ($document->currentStep?->isForCustomer()) {
            $access = $this->customers->portal($company, $document->project->customer_id)['access'];
            if ($access !== 'open') {
                throw new DomainException("customer_{$access}");
            }
            $sent = $this->sendToCustomer($document, $document->currentStep, $user, true);
        } else {
            $step = $this->contractorStep($document) ?? throw new DomainException('not_current');
            $access = $this->contractorAccess($document);
            if ($access !== 'open' && ! ($step->isHandover() && $access === 'off_project')) {
                throw new DomainException('contractor_not_reachable');
            }
            $sent = $this->sendToContractor($document, $step, $user, true);
        }
        if (! $sent) {
            throw new DomainException('just_notified');
        }
    }

    /** The step the contractor is told about: the one waiting for them, or else the last handover. */
    public function contractorStep(Document $document): ?DocumentStep
    {
        if ($document->state === 'running' && $document->currentStep?->isForContractor()) {
            return $document->currentStep;
        }

        return in_array($document->state, ['running', 'done'], true)
            ? $document->steps->last(fn (DocumentStep $s): bool => $s->isHandover() && $s->state === 'done' && $s->round === $document->steps->max('round'))
            : null;
    }

    /** Whether the contractor can act in their portal: open, none or off_project. */
    public function contractorAccess(Document $document): string
    {
        return match (true) {
            $document->contractor_id === null || Accounts::active($document->contractor_id)->isEmpty() => 'none',
            ! $document->project->lots->contains('contractor_id', $document->contractor_id) => 'off_project',
            default => 'open',
        };
    }

    /** Tells the office what someone did in their portal. */
    public function tellOffice(Document $document, DocumentStep $step, string $name): void
    {
        $verb = match (true) {
            $step->action === 'deposit' => $step->version > 1 ? 'new_version' : 'deposited',
            $step->state === 'refused' => 'refused',
            $step->action === 'task' => 'completed',
            default => 'accepted',
        };
        $facts = ['name' => $name, 'document' => $document->name, 'project' => $document->project->name, 'version' => $step->version];
        try {
            foreach ($this->officeAddresses($document->company_id) as $address) {
                $this->send($document->company_id, $address, new NoticeMail(
                    title: ["office_{$verb}_subject", $facts],
                    lines: [["office_{$verb}", $facts]],
                    quote: $step->comment,
                    button: ['office_button', rtrim((string) config('app.url'), '/')."/admin/modules/building-projects/documents/{$document->id}"],
                    company: $this->customers->company($document->company_id)['name'],
                ));
            }
        } catch (Throwable $e) {
            report($e); // What they did is in the document anyway.
        }
    }

    public function invite(Account $account, string $token): void
    {
        $this->sendLink($account, $token, 'invitation', ['days' => Accounts::INVITATION_DAYS]);
    }

    public function passwordLink(Account $account, string $token, int $minutes): void
    {
        $this->sendLink($account, $token, 'password', ['minutes' => $minutes]);
    }

    /** @param  array<string, mixed>  $facts */
    private function sendLink(Account $account, string $token, string $text, array $facts): void
    {
        $name = $this->customers->company($account->company_id)['name'];
        // After the '#': browsers never send it, so it stays out of every log.
        $this->send($account->company_id, $account->email, new NoticeMail(
            title: ["{$text}_subject", ['company' => $name]],
            lines: [["{$text}_text", ['company' => $name]], ["{$text}_validity", $facts]],
            button: ['choose_password', $this->customers->portalUrl($account->company_id, 'contractors/password').'#'.$token],
            company: $name,
            answerTo: $this->officeAddress($account->company_id),
        ));
    }

    /** False when another request has just sent it. */
    private function sendToCustomer(Document $document, DocumentStep $step, string $user, bool $again): bool
    {
        if (! $this->claim($step, $again)) {
            return false;
        }

        $company = $document->company_id;
        $customer = $document->project->customer_id;
        $email = (string) $this->customers->portal($company, $customer)['email'];
        try {
            $this->send($company, $email, new NoticeMail(
                title: ['customer_subject', ['document' => $document->name]],
                lines: [['customer_turn', ['document' => $document->name, 'project' => $document->project->name]]],
                button: ['customer_button', $this->customers->portalUrl($company, "documents/{$document->id}")],
                company: $this->customers->company($company)['name'],
                password: $this->customers->hasPassword($customer) ? null : $this->customers->portalUrl($company, 'forgot-password'),
                answerTo: $this->officeAddress($company),
            ));
            $document->events()->create(['kind' => 'notified', 'data' => ['step' => $step->label, 'email' => $email], 'user_name' => $user]);
        } catch (Throwable $e) {
            report($e);
            $this->failed($step);
            $document->events()->create(['kind' => 'notice_failed', 'data' => ['step' => $step->label, 'email' => $email], 'user_name' => $user]);
        }

        return true;
    }

    private function sendToContractor(Document $document, DocumentStep $step, string $user, bool $again): bool
    {
        if (! $this->claim($step, $again)) {
            return false;
        }
        $text = match (true) {
            $step->isHandover() => 'contractor_handover',
            $step->action === 'deposit' && $step->request !== null => 'contractor_correct',
            default => 'contractor_turn',
        };
        if (! $this->deliver($document, $step->label, $user, $text, ['step' => $step->label])) {
            $this->failed($step);
        }

        return true;
    }

    /**
     * To everyone who can sign in for the contractor. False if one email could not leave.
     *
     * @param  array<string, mixed>  $facts
     */
    private function deliver(Document $document, string $label, string $user, string $key, array $facts): bool
    {
        $company = $document->company_id;
        $facts += ['company' => $this->customers->company($company)['name'], 'document' => $document->name, 'project' => $document->project->name];
        $all = true;
        foreach (Accounts::active((int) $document->contractor_id) as $account) {
            try {
                $this->send($company, $account->email, new NoticeMail(
                    title: ["{$key}_subject", $facts],
                    lines: [[$key, $facts]],
                    button: ['customer_button', $this->customers->portalUrl($company, "contractors/documents/{$document->id}")],
                    company: $facts['company'],
                    answerTo: $this->officeAddress($company),
                ));
                $kind = 'contractor_told';
            } catch (Throwable $e) {
                report($e);
                $all = false;
                $kind = 'contractor_not_told';
            }
            $document->events()->create(['kind' => $kind, 'data' => ['step' => $label, 'email' => $account->email], 'user_name' => $user]);
        }

        return $all;
    }

    /** Claimed before sending: two requests at once send one email. */
    private function claim(DocumentStep $step, bool $again): bool
    {
        return DocumentStep::query()->whereKey($step->id)->where('state', $step->state)
            ->where(fn ($q) => $q->whereNull('notified_at')->when($again, fn ($r) => $r->orWhere('notified_at', '<', now()->subMinute())))
            ->update(['notified_at' => now(), 'notice_failed' => false]) > 0;
    }

    private function failed(DocumentStep $step): void
    {
        DocumentStep::query()->whereKey($step->id)->update(['notified_at' => null, 'notice_failed' => true]);
    }

    private function send(int $company, string $address, NoticeMail $mail): void
    {
        // The company may have its own mail server in the host's settings.
        if (app()->bound(self::MAIL_CONFIGURATOR)) {
            app(self::MAIL_CONFIGURATOR)->applyCompanyConfig($company);
        }
        Mail::to($address)->locale((string) $this->settings->getCompany($company, 'language', 'en'))->send($mail);
    }

    private function officeAddress(int $company): ?string
    {
        $address = $this->settings->getCompany($company, 'notification_email');

        return is_string($address) && $address !== self::HOST_DEFAULT && filter_var($address, FILTER_VALIDATE_EMAIL) ? $address : null;
    }

    /**
     * The company's notification address or, until it is set, the members in charge.
     *
     * @return list<string>
     */
    private function officeAddresses(int $company): array
    {
        $address = $this->officeAddress($company);
        if ($address !== null) {
            return [$address];
        }

        return array_values(array_unique(array_column(array_filter(
            $this->host->companyMembers($company),
            fn (array $m): bool => $this->authorization->allows($m['id'], $company, self::ABILITY),
        ), 'email')));
    }
}
