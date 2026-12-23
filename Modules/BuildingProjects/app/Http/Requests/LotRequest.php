<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Http\Requests;

final class LotRequest extends ModuleRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'contractor_id' => ['required', 'integer', 'min:1'],
            'label' => ['required', 'string', 'max:200'],
        ];
    }
}
