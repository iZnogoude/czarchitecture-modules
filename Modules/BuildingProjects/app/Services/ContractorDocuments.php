<?php

namespace Modules\BuildingProjects\Services;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Modules\BuildingProjects\Models\Document;
use Modules\BuildingProjects\Models\DocumentStep;
use Modules\BuildingProjects\Models\DocumentType;
use Modules\BuildingProjects\Models\DocumentVersion;
use Modules\BuildingProjects\Models\Project;

/**
 * Projects and documents as a contractor may see them: their own only, in the versions
 * they gave or were asked about, with a state in plain words. Never the customer, the
 * other contractors, nor the office's steps and remarks.
 */
final class ContractorDocuments
{
    private const RELATIONS = ['project.lots', 'type', 'versions', 'steps'];

    /** @return Collection<int, Project> */
    public function projects(int $company, int $contractor): Collection
    {
        return Project::query()->where('company_id', $company)->whereNull('archived_at')
            ->whereHas('lots', fn (Builder $q) => $q->where('contractor_id', $contractor))
            ->with(['lots' => fn ($q) => $q->where('contractor_id', $contractor)])->orderByDesc('id')->get();
    }

    /**
     * What a contractor can deposit: the types whose first step is theirs.
     *
     * @param  Collection<int, DocumentType>  $types
     * @return Collection<int, DocumentType>
     */
    public function types(Collection $types): Collection
    {
        return $types->filter(fn (DocumentType $t): bool => $t->isDepositedByContractor())->values();
    }

    /** @return Collection<int, Document> */
    public function all(int $company, int $contractor): Collection
    {
        return $this->visible($company, $contractor)->with(self::RELATIONS)->orderByDesc('id')->get();
    }

    public function find(int $company, int $contractor, int $id): Document
    {
        return $this->visible($company, $contractor)->with(self::RELATIONS)->findOrFail($id);
    }

    public function sees(Document $document): bool
    {
        return $document->contractor_id !== null
            && $this->visible($document->company_id, $document->contractor_id)->whereKey($document->id)->exists();
    }

    /** The step waiting for the contractor, while they work on the project. */
    public function pending(Document $document): ?DocumentStep
    {
        if ($document->state !== 'running' || $document->project->archived_at !== null || ! $document->project->lots->contains('contractor_id', $document->contractor_id)) {
            return null;
        }

        return $document->steps->first(fn (DocumentStep $s): bool => $s->state === 'current' && $s->isForContractor());
    }

    /** The approval handed to the contractor, unless a later round replaced it. */
    public function handover(Document $document): ?DocumentStep
    {
        $round = $document->steps->max('round');

        return $document->steps->last(fn (DocumentStep $s): bool => $s->isHandover() && $s->state === 'done' && $s->round === $round);
    }

    /**
     * What this contractor answered, last first. Deposits are not answers.
     *
     * @return list<DocumentStep>
     */
    public function answers(Document $document): array
    {
        return array_values($document->steps->reverse()->filter(fn (DocumentStep $s): bool => $s->isForContractor()
            && $s->action !== 'deposit' && in_array($s->state, ['done', 'refused'], true))->all());
    }

    /**
     * Last first.
     *
     * @return list<DocumentVersion>
     */
    public function versions(Document $document): array
    {
        $numbers = $document->steps->filter(fn (DocumentStep $s): bool => ($s->isForContractor() && in_array($s->state, ['done', 'refused'], true)) || ($s->isHandover() && $s->state === 'done'))->pluck('version')->all();
        // To answer, or to correct, they need the version in question.
        if (($pending = $this->pending($document)) !== null && ($pending->action !== 'deposit' || $pending->request !== null)) {
            $numbers[] = $document->versions->max('number');
        }

        return array_values($document->versions->whereIn('number', $numbers)->all());
    }

    /** Where the document stands, for the contractor. */
    public function state(Document $document): string
    {
        $pending = $this->pending($document);
        if ($pending !== null) {
            return match (true) {
                $pending->action !== 'deposit' => 'to_answer',
                $pending->request !== null => 'to_correct',
                default => 'to_deposit',
            };
        }
        if ($document->state === 'dropped') {
            return 'dropped';
        }
        if ($this->handover($document) !== null) {
            return 'handed_over';
        }
        $current = $document->steps->firstWhere('state', 'current');
        $last = $this->answers($document)[0] ?? null;

        return match (true) {
            $document->state === 'running' && $current?->actor === 'customer' => 'with_customer',
            $document->state === 'refused' && $document->steps->last(fn (DocumentStep $s): bool => $s->state === 'refused')?->isForContractor() => 'you_refused',
            $document->state === 'done' && $last !== null => $last->action === 'task' ? 'you_did' : 'you_accepted',
            $document->state === 'done' => 'finished',
            default => 'with_office',
        };
    }

    /** @return Builder<Document> */
    private function visible(int $company, int $contractor): Builder
    {
        return Document::query()->where('company_id', $company)->where('contractor_id', $contractor)
            ->where(fn (Builder $q) => $q
                ->whereHas('steps', fn (Builder $s) => $s->where('actor', 'contractor')->whereIn('state', ['done', 'refused']))
                ->orWhereHas('steps', fn (Builder $s) => $s->where('action', 'handover')->where('state', 'done'))
                ->orWhere(fn (Builder $r) => $r->where('state', 'running')
                    ->whereHas('project', fn (Builder $p) => $p->whereNull('archived_at')->whereHas('lots', fn (Builder $l) => $l->where('contractor_id', $contractor)))
                    ->whereHas('currentStep', fn (Builder $s) => $s->where('actor', 'contractor'))));
    }
}
