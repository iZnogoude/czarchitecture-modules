<?php

namespace Modules\BuildingProjects\Http\Requests;

use Illuminate\Validation\Rule;
use Modules\BuildingProjects\Models\DocumentStep;
use Modules\BuildingProjects\Rules\AcceptedFile;

final class AnswerRequest extends ModuleRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        $refusing = str_ends_with($this->path(), '/refuse');

        return [
            'channel' => ['nullable', 'string', Rule::in(DocumentStep::CHANNELS)],
            'comment' => [$refusing ? 'required' : 'nullable', 'string', 'max:2000'],
            ...($refusing ? [] : ['file' => ['nullable', new AcceptedFile]]),
        ];
    }
}
