<?php

namespace Modules\BuildingProjects\Services;

use Closure;
use DomainException;
use Illuminate\Contracts\Pagination\Paginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use InvoiceShelf\Modules\Contracts\Host\CompanyDataReader;
use Modules\BuildingProjects\Jobs\TellOffice;
use Modules\BuildingProjects\Jobs\TellTurn;
use Modules\BuildingProjects\Models\Document;
use Modules\BuildingProjects\Models\DocumentStep;
use Modules\BuildingProjects\Models\DocumentType;
use Modules\BuildingProjects\Models\Project;
use Modules\BuildingProjects\Models\TypeStep;
use Modules\BuildingProjects\Support\ContractorUser;
use Throwable;

final class DocumentsService
{
    public const VIEWS = ['mine', 'others', 'closed'];

    private const PER_PAGE = 50;

    private const SUMMARY = ['project', 'type', 'contractor', 'latestVersion', 'currentStep.actorType'];

    public function __construct(private readonly FileStore $files, private readonly CompanyDataReader $host, private readonly Notices $notices, private readonly ContractorDocuments $forContractor) {}

    /** @return Paginator<int, Document> */
    public function view(int $company, string $view): Paginator
    {
        return $this->inView($company, $view)->with(self::SUMMARY)->orderByDesc('id')->simplePaginate(self::PER_PAGE);
    }

    /** @return array<string, int> */
    public function counts(int $company): array
    {
        return array_combine(self::VIEWS, array_map(fn (string $view): int => $this->inView($company, $view)->count(), self::VIEWS));
    }

    /** @return Collection<int, Document> */
    public function ofProject(int $company, int $project): Collection
    {
        return Document::query()->where('company_id', $company)->where('project_id', $project)
            ->with(self::SUMMARY)->orderByDesc('id')->get();
    }

    public function find(int $company, int $id): Document
    {
        return Document::query()->where('company_id', $company)
            ->with([...self::SUMMARY, 'versions', 'steps.actorType', 'events'])->findOrFail($id);
    }

    /** @param  array<string, mixed>  $data */
    public function create(int $company, string $user, array $data, UploadedFile $file): int
    {
        return $this->deposit($company, $user, $data, $file, false);
    }

    /** @param  array<string, mixed>  $data */
    public function depositAsContractor(ContractorUser $by, array $data, UploadedFile $file): int
    {
        return $this->deposit($by->company, $by->signature(), [...$data, 'contractor_id' => $by->contractor], $file, true);
    }

    /** @param  array<string, mixed>  $data */
    private function deposit(int $company, string $user, array $data, UploadedFile $file, bool $inPortal): int
    {
        return $this->withFile($company, $file, function (array $stored) use ($company, $user, $data, $inPortal): int {
            $project = Project::query()->where('company_id', $company)->whereNull('archived_at')->lockForUpdate()->find($data['project_id']);
            $type = DocumentType::query()->where('company_id', $company)->with('steps')->lockForUpdate()->find($data['type_id']);
            if ($project === null || $type === null || ($inPortal && ! $type->isDepositedByContractor())) {
                throw ValidationException::withMessages([$project === null ? 'project_id' : 'type_id' => 'invalid']);
            }

            $contractor = $type->needsContractor() ? ($data['contractor_id'] ?? null) : null;
            if ($type->needsContractor() && ($contractor === null || ! $project->lots()->where('contractor_id', $contractor)->exists())) {
                throw ValidationException::withMessages([$inPortal ? 'project_id' : 'contractor_id' => $contractor === null ? 'required' : 'invalid']);
            }

            $circuit = Circuit::start($type->steps, $this->decision($user, 1, $inPortal));
            $document = Document::query()->create([
                'company_id' => $company, 'project_id' => $project->id, 'type_id' => $type->id, 'contractor_id' => $contractor, 'name' => $data['name'],
                'currency' => $this->host->findCustomer($company, $project->customer_id)['currency']['code'] ?? null, 'state' => $circuit->state(),
            ]);
            $this->addVersion($document, $user, 1, $data['amount'] ?? null, $stored);
            $this->store($document, $circuit, $user, $inPortal);
            if ($inPortal) {
                $this->tellOffice($circuit->steps()[0], $user);
            }

            return $document->id;
        });
    }

    /** `$after`: the version the member was looking at, so that a double click adds one version. */
    public function newVersion(int $company, int $id, string $user, int $after, ?int $amount, UploadedFile $file): void
    {
        $this->withFile($company, $file, fn (array $stored) => $this->act($company, $id, $user, function (Circuit $circuit, Document $document) use ($user, $after, $amount, $stored): void {
            if ((int) $document->versions()->max('number') !== $after) {
                throw new DomainException('changed');
            }
            $circuit->newVersion($this->decision($user, $after + 1));
            $this->addVersion($document, $user, $after + 1, $amount, $stored);
        }));
    }

    /** `$step`: the request on the contractor's screen; `$after`: the version it was about. */
    public function newVersionAsContractor(ContractorUser $by, int $id, int $step, int $after, ?int $amount, UploadedFile $file): void
    {
        $user = $by->signature();
        $this->withFile($by->company, $file, fn (array $stored) => $this->act($by->company, $id, $user, function (Circuit $circuit, Document $document) use ($by, $user, $step, $after, $amount, $stored): void {
            $current = $this->turnOf($by, $circuit, $document, $step);
            if ($current->action !== 'deposit') {
                throw new DomainException('not_current');
            }
            if ((int) $document->versions()->max('number') !== $after) {
                throw new DomainException('changed');
            }
            $circuit->newVersion($this->decision($user, $after + 1, true));
            $this->addVersion($document, $user, $after + 1, $amount, $stored);
            $this->tellOffice($current, $user);
        }, true));
    }

    public function answerAsContractor(ContractorUser $by, int $id, int $step, int $version, bool $refusing, ?string $comment): void
    {
        $user = $by->signature();
        $this->act($by->company, $id, $user, function (Circuit $circuit, Document $document) use ($by, $user, $step, $version, $refusing, $comment): void {
            $this->turnOf($by, $circuit, $document, $step);
            $this->answerInPortal($circuit, $document, $user, $step, $version, $refusing, ['comment' => $comment]);
        }, true);
    }

    private function turnOf(ContractorUser $by, Circuit $circuit, Document $document, int $step): DocumentStep
    {
        $current = $circuit->current();
        if ($current?->id !== $step || ! $current->isForContractor() || $document->contractor_id !== $by->contractor
            || ! $document->project->lots()->where('contractor_id', $by->contractor)->exists()) {
            throw new DomainException('not_current');
        }

        return $current;
    }

    /** @param  array{channel?: string|null, comment?: string|null}  $answer */
    public function accept(int $company, int $id, int $step, string $user, array $answer, ?UploadedFile $proof): void
    {
        $run = fn (?array $stored) => $this->act($company, $id, $user, function (Circuit $circuit, Document $document) use ($step, $user, $answer, $stored): void {
            $done = $circuit->complete($step, $this->answer($circuit, $step, $document, $user, $answer, $stored));
            $this->log($document, $user, match ($done->action) {
                'task' => 'completed', 'handover' => 'handed_over', default => 'accepted'
            }, $this->facts($done));
            if ($done->isHandover()) {
                DB::afterCommit(fn () => $this->notices->tellHandover($done->id, $user));
            }
        });

        $proof === null ? $run(null) : $this->withFile($company, $proof, $run);
    }

    /** @param  array{channel?: string|null, comment: string}  $answer */
    public function refuse(int $company, int $id, int $step, string $user, array $answer): void
    {
        $this->act($company, $id, $user, function (Circuit $circuit, Document $document) use ($step, $user, $answer): void {
            $this->log($document, $user, 'refused', $this->facts($circuit->refuse($step, $this->answer($circuit, $step, $document, $user, $answer, null))));
        });
    }

    /** `$version`: the one on the customer's screen, so that nobody accepts a file they have not seen. */
    public function answerAsCustomer(int $company, int $customer, string $name, int $id, int $step, int $version, bool $refusing, ?string $comment): void
    {
        $this->act($company, $id, $name, function (Circuit $circuit, Document $document) use ($customer, $name, $step, $version, $refusing, $comment): void {
            $current = $circuit->current();
            if ($current?->id !== $step || ! $current->isForCustomer() || $document->project->customer_id !== $customer) {
                throw new DomainException('not_current');
            }
            $this->answerInPortal($circuit, $document, $name, $step, $version, $refusing, ['customer_id' => $customer, 'comment' => $comment]);
        }, true);
    }

    /** @param  array<string, mixed>  $answer */
    private function answerInPortal(Circuit $circuit, Document $document, string $name, int $step, int $version, bool $refusing, array $answer): void
    {
        if ((int) $document->versions()->max('number') !== $version) {
            throw new DomainException('changed');
        }
        $answer = [...$this->decision($name, $version, true), ...$answer];
        $done = $refusing ? $circuit->refuse($step, $answer) : $circuit->complete($step, $answer);
        $this->log($document, $name, $refusing ? 'refused' : ($done->action === 'task' ? 'completed' : 'accepted'), $this->facts($done));
        $this->tellOffice($done, $name);
    }

    /**
     * Asks for a new version. The office may do so instead of its own review: that counts
     * as a refusal. `$message` is for the contractor, when the new version is theirs.
     */
    public function restart(int $company, int $id, string $user, ?string $message): void
    {
        $this->act($company, $id, $user, function (Circuit $circuit, Document $document) use ($user, $message): void {
            $current = $circuit->current();
            if ($circuit->state() === 'running' && $current?->actor === 'office' && $current->action === 'decision' && $current->id !== null) {
                $this->log($document, $user, 'refused', $this->facts($circuit->refuse($current->id, $this->decision($user, (int) $document->versions()->max('number')))));
            }
            $deposit = $circuit->restart();
            if ($deposit?->isForContractor()) {
                if ($message === null) {
                    throw ValidationException::withMessages(['message' => 'required']);
                }
                $deposit->request = $message;
            }
            $this->log($document, $user, 'restarted', ['comment' => $deposit?->request]);
        });
    }

    /** `$tell`: the contractor gets an email, and reads `$message` in their portal. */
    public function drop(int $company, int $id, string $user, bool $tell = false, ?string $message = null): void
    {
        $this->act($company, $id, $user, function (Circuit $circuit, Document $document) use ($user, $tell, $message): void {
            $tell = $tell && $this->forContractor->sees($document);
            $circuit->drop();
            $document->closing_note = $tell ? $message : null;
            $this->log($document, $user, 'dropped', ['comment' => $document->closing_note]);
            if ($tell) {
                DB::afterCommit(fn () => $this->notices->tellDropped($document->id, $user));
            }
        });
    }

    /** @param  array<string, mixed>  $fields */
    public function addStep(int $company, int $id, string $user, array $fields, ?int $before, string $reason): void
    {
        $this->act($company, $id, $user, function (Circuit $circuit, Document $document) use ($user, $fields, $before, $reason): void {
            $this->checkActor($document, $fields);
            $circuit->insert(new DocumentStep($fields), $before);
            $this->log($document, $user, 'step_added', ['step' => $fields['label'], 'reason' => $reason]);
        });
    }

    /** @param  array<string, mixed>  $fields */
    public function changeStep(int $company, int $id, int $step, string $user, array $fields, string $reason): void
    {
        $this->act($company, $id, $user, function (Circuit $circuit, Document $document) use ($step, $user, $fields, $reason): void {
            $this->checkActor($document, $fields);
            $before = $document->steps->firstWhere('id', $step)?->only(TypeStep::FIELDS);
            $circuit->change($step, $fields);
            $this->log($document, $user, 'step_changed', ['step' => $fields['label'], 'before' => $before, 'after' => $fields, 'reason' => $reason]);
        });
    }

    public function removeStep(int $company, int $id, int $step, string $user, string $reason): void
    {
        $this->act($company, $id, $user, function (Circuit $circuit, Document $document) use ($step, $user, $reason): void {
            $this->log($document, $user, 'step_removed', ['step' => $circuit->remove($step)->label, 'reason' => $reason]);
        });
    }

    /**
     * Runs one change on a locked document: two members acting at once are served one
     * after the other, and the second sees what the first did.
     *
     * @param  Closure(Circuit, Document): void  $change
     * @param  bool  $inPortal  the person does not wait for the emails to leave
     */
    private function act(int $company, int $id, string $user, Closure $change, bool $inPortal = false): void
    {
        DB::transaction(function () use ($company, $id, $user, $change, $inPortal): void {
            $document = Document::query()->where('company_id', $company)->lockForUpdate()->findOrFail($id);
            if ($document->project->archived_at !== null) {
                throw new DomainException('project_archived');
            }
            $circuit = new Circuit(array_values($document->steps->all()), $document->state);
            $change($circuit, $document);
            $this->store($document, $circuit, $user, $inPortal);
        });
    }

    private function store(Document $document, Circuit $circuit, string $user, bool $inPortal = false): void
    {
        $steps = $circuit->steps();
        $kept = array_filter(array_map(fn (DocumentStep $s): ?int => $s->id, $steps));
        $document->steps()->whereNotIn('id', $kept)->delete();
        foreach ($steps as $position => $step) {
            $step->position = $position;
            $document->steps()->save($step);
        }
        $document->fill(['state' => $circuit->state()])->save();
        if ($circuit->current()?->isForCustomer() || $circuit->current()?->isForContractor()) {
            DB::afterCommit(fn () => $inPortal ? TellTurn::dispatchAfterResponse($document->id, $user) : $this->notices->tellTurn($document->id, $user));
        }
    }

    /** The step has its id once stored. */
    private function tellOffice(DocumentStep $step, string $name): void
    {
        DB::afterCommit(fn () => TellOffice::dispatchAfterResponse($step->id, $name));
    }

    /** @param  array{file_name: string, path: string, size: int, sha256: string}  $stored */
    private function addVersion(Document $document, string $user, int $number, ?int $amount, array $stored): void
    {
        $document->versions()->create([...$stored, 'number' => $number, 'amount' => $amount, 'user_name' => $user]);
        $this->log($document, $user, 'version', ['version' => $number, 'file' => $stored['file_name']]);
    }

    /**
     * Keeps the file only if what it was sent for succeeds.
     *
     * @template T
     *
     * @param  Closure(array{file_name: string, path: string, size: int, sha256: string}): T  $use
     * @return T
     */
    private function withFile(int $company, UploadedFile $file, Closure $use): mixed
    {
        $stored = $this->files->put($company, $file);
        try {
            return DB::transaction(fn () => $use($stored));
        } catch (Throwable $e) {
            $this->files->delete($stored['path']);
            throw $e;
        }
    }

    /** @return array<string, mixed> */
    private function decision(string $user, int $version, bool $inPortal = false): array
    {
        return ['decided_at' => now(), 'decided_by' => $user, 'version' => $version, ...($inPortal ? ['channel' => 'portal'] : [])];
    }

    /**
     * @param  array<string, mixed>  $answer
     * @param  array<string, mixed>|null  $proof
     * @return array<string, mixed>
     */
    private function answer(Circuit $circuit, int $stepId, Document $document, string $user, array $answer, ?array $proof): array
    {
        $step = $circuit->current();
        if ($step?->id !== $stepId) {
            throw new DomainException('not_current');
        }
        if ($step->isForCustomer()) {
            throw new DomainException('customer_answers');
        }
        if ($step->isForContractor() && $step->action !== 'deposit' && $this->notices->contractorAccess($document) === 'open') {
            throw new DomainException('contractor_answers');
        }
        $forSomeoneElse = $step->actor !== 'office' && $step->action === 'decision';
        if ($forSomeoneElse && empty($answer['channel'])) {
            throw ValidationException::withMessages(['channel' => 'required']);
        }

        return [
            ...$this->decision($user, (int) $document->versions()->max('number')),
            'channel' => $forSomeoneElse ? $answer['channel'] : null,
            'comment' => $answer['comment'] ?? null,
            'proof_name' => $proof['file_name'] ?? null,
            'proof_path' => $proof['path'] ?? null,
        ];
    }

    /** @return array<string, mixed> */
    private function facts(DocumentStep $step): array
    {
        return ['step' => $step->label, 'version' => $step->version, 'actor' => $step->actor, 'channel' => $step->channel, 'comment' => $step->comment];
    }

    /** @param  array<string, mixed>  $data */
    private function log(Document $document, string $user, string $kind, array $data = []): void
    {
        $document->events()->create(['kind' => $kind, 'data' => $data, 'user_name' => $user]);
    }

    /** @param  array<string, mixed>  $fields */
    private function checkActor(Document $document, array $fields): void
    {
        if (($fields['actor'] === 'contractor' || $fields['action'] === 'handover') && $document->contractor_id === null) {
            throw ValidationException::withMessages([$fields['actor'] === 'contractor' ? 'actor' : 'action' => 'no_contractor']);
        }
    }

    /** @return Builder<Document> */
    private function inView(int $company, string $view): Builder
    {
        // A customer who was not told waits for the office too.
        $office = fn (Builder $q) => $q->where(fn (Builder $r) => $r->where('actor', 'office')
            ->orWhere(fn (Builder $c) => $c->where('actor', 'customer')->where('action', '!=', 'deposit')->whereNull('notified_at')));
        $query = Document::query()->where('company_id', $company)
            ->whereHas('project', fn (Builder $q) => $q->whereNull('archived_at'));

        return match ($view) {
            'mine' => $query->where(fn (Builder $q) => $q->where('state', 'refused')
                ->orWhere(fn (Builder $r) => $r->where('state', 'running')->whereHas('currentStep', $office))),
            'others' => $query->where('state', 'running')->whereDoesntHave('currentStep', $office),
            default => $query->whereIn('state', ['filed', 'done', 'dropped']),
        };
    }
}
