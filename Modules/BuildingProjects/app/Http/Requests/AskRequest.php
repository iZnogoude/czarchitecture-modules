<?php

namespace Modules\BuildingProjects\Http\Requests;

/** Words for the contractor: what to correct, or why the document stops. */
final class AskRequest extends ModuleRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return ['message' => ['nullable', 'string', 'max:2000'], 'tell' => ['nullable', 'boolean']];
    }
}
