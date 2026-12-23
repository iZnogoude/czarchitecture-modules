<?php

namespace Modules\BuildingProjects\Services;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Modules\BuildingProjects\Models\Document;
use Modules\BuildingProjects\Models\DocumentStep;
use Modules\BuildingProjects\Models\DocumentVersion;

/**
 * Documents as their customer may see them: only those that reached them, only in the
 * versions they were asked about. The office's own steps and remarks never leave it.
 */
final class CustomerDocuments
{
    /** @return Collection<int, Document> */
    public function all(int $company, int $customer): Collection
    {
        return $this->visible($company, $customer)->with(['project', 'type', 'contractor', 'versions', 'steps'])->orderByDesc('id')->get();
    }

    public function find(int $company, int $customer, int $id): Document
    {
        return $this->visible($company, $customer)->with(['project', 'type', 'contractor', 'versions', 'steps'])->findOrFail($id);
    }

    /** The step waiting for the customer, if any. */
    public function pending(Document $document): ?DocumentStep
    {
        return $document->state === 'running' && $document->project->archived_at === null
            ? $document->steps->first(fn (DocumentStep $s): bool => $s->state === 'current' && $s->isForCustomer())
            : null;
    }

    /**
     * What this customer answered, last first.
     *
     * @return list<DocumentStep>
     */
    public function answers(Document $document, int $customer): array
    {
        return array_values($document->steps->reverse()->filter(fn (DocumentStep $s): bool => $s->isForCustomer()
            && in_array($s->state, ['done', 'refused'], true) && in_array($s->customer_id, [null, $customer], true))->all());
    }

    /**
     * The versions they were asked about, last first.
     *
     * @return list<DocumentVersion>
     */
    public function versions(Document $document, int $customer): array
    {
        $numbers = array_map(fn (DocumentStep $s): ?int => $s->version, $this->answers($document, $customer));
        if ($this->pending($document) !== null) {
            $numbers[] = $document->versions->max('number');
        }

        return array_values($document->versions->whereIn('number', $numbers)->all());
    }

    /** @return Builder<Document> */
    private function visible(int $company, int $customer): Builder
    {
        $theirs = fn (Builder $q) => $q->where('actor', 'customer')->where('action', '!=', 'deposit');

        return Document::query()->where('company_id', $company)
            ->whereHas('project', fn (Builder $q) => $q->where('customer_id', $customer))
            ->where(fn (Builder $q) => $q
                ->whereHas('steps', fn (Builder $s) => $theirs($s)->whereIn('state', ['done', 'refused'])
                    ->where(fn (Builder $r) => $r->whereNull('customer_id')->orWhere('customer_id', $customer)))
                ->orWhere(fn (Builder $r) => $r->where('state', 'running')
                    ->whereHas('project', fn (Builder $p) => $p->whereNull('archived_at'))
                    ->whereHas('currentStep', $theirs)));
    }
}
