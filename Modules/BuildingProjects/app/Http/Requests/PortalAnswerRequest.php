<?php

namespace Modules\BuildingProjects\Http\Requests;

final class PortalAnswerRequest extends ModuleRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'step' => ['required', 'integer', 'min:1'],
            // The version on the customer's screen: an answer is about one precise file.
            'version' => ['required', 'integer', 'min:1'],
            'comment' => [str_ends_with($this->path(), '/refuse') ? 'required' : 'nullable', 'string', 'max:2000'],
        ];
    }
}
