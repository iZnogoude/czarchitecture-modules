<?php

namespace Modules\BuildingProjects\Http\Requests;

use Illuminate\Validation\Rule;

final class DocumentTypeRequest extends ModuleRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'label' => ['required', 'string', 'max:80', Rule::unique('bpr_document_types')->where('company_id', $this->company())->ignore($this->route('id'))],
            'from_contractor' => ['required', 'boolean'],
            'steps' => ['present', 'array', 'max:30'],
            ...StepRules::for($this->company(), 'steps.*.'),
        ];
    }
}
