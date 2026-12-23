<?php

namespace Modules\BuildingProjects\Services;

use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;
use Modules\BuildingProjects\Models\Document;
use Modules\BuildingProjects\Models\DocumentType;

final class DocumentTypesService
{
    /**
     * The company's types. Starts with usual ones, in the language of the installation.
     *
     * @return Collection<int, DocumentType>
     */
    public function all(int $company): Collection
    {
        if (DocumentType::query()->where('company_id', $company)->doesntExist()) {
            DB::transaction(fn () => $this->seed($company));
        }

        return DocumentType::query()->where('company_id', $company)->with('steps.actorType')->orderBy('id')->get();
    }

    public function find(int $company, int $id): DocumentType
    {
        return DocumentType::query()->where('company_id', $company)->with('steps.actorType')->findOrFail($id);
    }

    /** @param  array<string, mixed>  $data */
    public function save(int $company, ?int $id, array $data): DocumentType
    {
        return DB::transaction(function () use ($company, $id, $data): DocumentType {
            $type = $id === null
                ? new DocumentType(['company_id' => $company])
                : DocumentType::query()->where('company_id', $company)->lockForUpdate()->findOrFail($id);
            $type->fill(['label' => $data['label'], 'from_contractor' => $data['from_contractor']])->save();

            // Nothing refers to these steps: a document copies them.
            $type->steps()->delete();
            foreach (array_values($data['steps'] ?? []) as $position => $step) {
                $type->steps()->create([...$step, 'position' => $position]);
            }

            return $this->find($company, $type->id);
        });
    }

    public function inUse(DocumentType $type): bool
    {
        return Document::query()->where('type_id', $type->id)->exists();
    }

    private function seed(int $company): void
    {
        $defaults = trans('buildingprojects::defaults.documents');
        foreach (is_array($defaults) ? $defaults : [] as [$label, $fromContractor, $steps]) {
            // 0 when another request is doing the same: it also writes the steps.
            if (DocumentType::query()->insertOrIgnore([
                'company_id' => $company, 'label' => $label, 'from_contractor' => $fromContractor, 'created_at' => now(), 'updated_at' => now(),
            ]) === 0) {
                continue;
            }
            $type = DocumentType::query()->where('company_id', $company)->where('label', $label)->firstOrFail();
            foreach ($steps as $position => [$stepLabel, $actor, $action]) {
                $type->steps()->create(['position' => $position, 'label' => $stepLabel, 'actor' => $actor, 'action' => $action]);
            }
        }
    }
}
