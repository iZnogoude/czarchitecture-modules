<?php

namespace Modules\BuildingProjects\Http\Requests;

use Illuminate\Validation\Rule;
use Modules\BuildingProjects\Models\TypeStep;
use Modules\BuildingProjects\Rules\OfficeHandsOver;

/** Rules of one step, shared by types of documents and documents. */
final class StepRules
{
    /** @return array<string, mixed> */
    public static function for(int $company, string $prefix = ''): array
    {
        return [
            $prefix.'label' => ['required', 'string', 'max:200'],
            $prefix.'actor' => ['required', 'string', Rule::in(TypeStep::ACTORS)],
            $prefix.'actor_type_id' => ['nullable', 'required_if:'.$prefix.'actor,type', 'prohibited_unless:'.$prefix.'actor,type', 'integer',
                Rule::exists('bpr_options', 'id')->where('company_id', $company)->where('kind', 'type')],
            $prefix.'action' => ['required', 'string', Rule::in(TypeStep::ACTIONS), new OfficeHandsOver],
            $prefix.'days' => ['nullable', 'integer', 'min:1', 'max:365'],
        ];
    }
}
