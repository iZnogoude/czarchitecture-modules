<?php

namespace Modules\BuildingProjects\Services;

use DomainException;
use Illuminate\Support\Facades\Mail;
use InvoiceShelf\Modules\Contracts\Host\CompanyDataReader;
use InvoiceShelf\Modules\Contracts\Host\ModuleAuthorization;
use InvoiceShelf\Modules\Contracts\Host\SettingsStore;
use Modules\BuildingProjects\Mail\NoticeMail;
use Modules\BuildingProjects\Models\Document;
use Modules\BuildingProjects\Models\DocumentStep;
use Throwable;

/**
 * Emails that send people to the document. They never carry the file, its amount or a way
 * to answer: that happens in the portal. A failed email never undoes what it announces.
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

    /** Tells the customer, once, that a document waits for them. Does nothing on another turn. */
    public function tellCustomer(int $documentId, string $user): void
    {
        $document = Document::query()->with(['project', 'currentStep'])->find($documentId);
        $step = $document?->currentStep;
        if ($document !== null && $step?->isForCustomer() && $step->notified_at === null
            && $this->customers->portal($document->company_id, $document->project->customer_id)['access'] === 'open') {
            $this->sendToCustomer($document, $step, $user, false);
        }
    }

    /** The same email, asked for by a member. */
    public function tellCustomerAgain(int $company, int $id, string $user): void
    {
        $document = Document::query()->where('company_id', $company)->with(['project', 'currentStep'])->findOrFail($id);
        if ($document->project->archived_at !== null) {
            throw new DomainException('project_archived');
        }
        if (! $document->currentStep?->isForCustomer()) {
            throw new DomainException('not_current');
        }
        $access = $this->customers->portal($company, $document->project->customer_id)['access'];
        if ($access !== 'open') {
            throw new DomainException("customer_{$access}");
        }
        if (! $this->sendToCustomer($document, $document->currentStep, $user, true)) {
            throw new DomainException('just_notified');
        }
    }

    /** Tells the office what the customer answered. */
    public function tellOffice(Document $document, DocumentStep $step, string $customer): void
    {
        $verb = $step->state === 'refused' ? 'refused' : ($step->action === 'task' ? 'completed' : 'accepted');
        try {
            foreach ($this->officeAddresses($document->company_id) as $address) {
                $this->send($document->company_id, $address, new NoticeMail(
                    title: ["office_{$verb}_subject", ['name' => $customer, 'document' => $document->name]],
                    lines: [["office_{$verb}", ['name' => $customer, 'document' => $document->name, 'project' => $document->project->name, 'version' => $step->version]]],
                    quote: $step->comment,
                    button: ['office_button', rtrim((string) config('app.url'), '/')."/admin/modules/building-projects/documents/{$document->id}"],
                    company: $this->customers->company($document->company_id)['name'],
                ));
            }
        } catch (Throwable $e) {
            report($e); // The answer is in the document anyway.
        }
    }

    /** False when another request has just sent it. */
    private function sendToCustomer(Document $document, DocumentStep $step, string $user, bool $again): bool
    {
        // Claimed before sending: two requests at once send one email.
        $claimed = DocumentStep::query()->whereKey($step->id)->where('state', 'current')
            ->where(fn ($q) => $q->whereNull('notified_at')->when($again, fn ($r) => $r->orWhere('notified_at', '<', now()->subMinute())))
            ->update(['notified_at' => now(), 'notice_failed' => false]);
        if ($claimed === 0) {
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
            DocumentStep::query()->whereKey($step->id)->update(['notified_at' => null, 'notice_failed' => true]);
            $document->events()->create(['kind' => 'notice_failed', 'data' => ['step' => $step->label, 'email' => $email], 'user_name' => $user]);
        }

        return true;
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
