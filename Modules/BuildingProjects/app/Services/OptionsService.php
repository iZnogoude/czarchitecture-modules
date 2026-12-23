<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Services;

use Illuminate\Support\Collection;
use Modules\BuildingProjects\Models\Contractor;
use Modules\BuildingProjects\Models\DocumentStep;
use Modules\BuildingProjects\Models\Option;
use Modules\BuildingProjects\Models\TypeStep;

final class OptionsService
{
    /**
     * The company's lists. A list never used yet starts with usual values, in the
     * language of the installation.
     *
     * @return Collection<int, Option>
     */
    public function all(int $company): Collection
    {
        foreach (Option::KINDS as $kind) {
            if (Option::query()->where('company_id', $company)->where('kind', $kind)->doesntExist()) {
                $labels = trans('buildingprojects::defaults.'.$kind);
                Option::query()->insertOrIgnore(array_map(fn (string $label): array => [
                    'company_id' => $company, 'kind' => $kind, 'label' => $label, 'created_at' => now(), 'updated_at' => now(),
                ], is_array($labels) ? $labels : []));
            }
        }

        return Option::query()->where('company_id', $company)->orderBy('id')->get();
    }

    public function find(int $company, int $id): Option
    {
        return Option::query()->where('company_id', $company)->findOrFail($id);
    }

    public function inUse(Option $option): bool
    {
        return Contractor::query()->where($option->kind.'_id', $option->id)->exists()
            || TypeStep::query()->where('actor_type_id', $option->id)->exists()
            || DocumentStep::query()->where('actor_type_id', $option->id)->exists();
    }
}
