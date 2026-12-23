<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Http\Requests;

use Illuminate\Validation\Rule;
use Modules\BuildingProjects\Models\Project;

final class ProjectRequest extends ModuleRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:200'],
            'customer_id' => ['required', 'integer', 'min:1'],
            'phase' => ['required', 'string', Rule::in(Project::PHASES)],
            'address' => ['nullable', 'string', 'max:500'],
            'starts_on' => ['nullable', 'date_format:Y-m-d'],
        ];
    }
}
