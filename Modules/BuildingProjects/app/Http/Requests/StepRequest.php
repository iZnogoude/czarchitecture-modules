<?php

namespace Modules\BuildingProjects\Http\Requests;

use Illuminate\Support\Arr;
use Modules\BuildingProjects\Models\TypeStep;

/** Adds or changes a step of one document; the reason is kept in its history. */
final class StepRequest extends ModuleRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            ...StepRules::for($this->company()),
            'before' => ['nullable', 'integer'],
            'reason' => ['required', 'string', 'max:1000'],
        ];
    }

    /** @return array<string, mixed> */
    public function step(): array
    {
        return [...array_fill_keys(TypeStep::FIELDS, null), ...Arr::only($this->validated(), TypeStep::FIELDS)];
    }
}
