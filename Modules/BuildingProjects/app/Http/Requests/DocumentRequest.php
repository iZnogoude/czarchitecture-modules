<?php

namespace Modules\BuildingProjects\Http\Requests;

final class DocumentRequest extends VersionRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'project_id' => ['required', 'integer', 'min:1'],
            'type_id' => ['required', 'integer', 'min:1'],
            'contractor_id' => ['nullable', 'integer', 'min:1'],
            'name' => ['required', 'string', 'max:200'],
            ...$this->fileRules(),
        ];
    }
}
