<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Http\Requests;

use Illuminate\Validation\Rule;
use Modules\BuildingProjects\Models\Option;

final class OptionRequest extends ModuleRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        $id = $this->route('id');
        $kind = $id === null
            ? $this->input('kind')
            : Option::query()->where('company_id', $this->company())->findOrFail((int) $id)->kind;

        return [
            ...($id === null ? ['kind' => ['required', 'string', Rule::in(Option::KINDS)]] : []),
            'label' => ['required', 'string', 'max:80', Rule::unique('bpr_options')
                ->where('company_id', $this->company())->where('kind', is_string($kind) ? $kind : '')->ignore($id)],
        ];
    }
}
