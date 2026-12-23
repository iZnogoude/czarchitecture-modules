<?php

namespace Modules\BuildingProjects\Http\Requests;

use Modules\BuildingProjects\Rules\AcceptedFile;
use Modules\BuildingProjects\Services\FileStore;

/** A file from outside: a new document, or a new version of one (`step` and `after`). */
final class ContractorDepositRequest extends VersionRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            ...($this->route('id') === null
                ? ['project_id' => ['required', 'integer', 'min:1'], 'type_id' => ['required', 'integer', 'min:1'], 'name' => ['required', 'string', 'max:200']]
                : ['step' => ['required', 'integer', 'min:1'], 'after' => ['required', 'integer', 'min:1']]),
            ...$this->fileRules(),
            'amount' => ['nullable', 'numeric', 'decimal:0,2', 'between:0,999999999'],
            // No office format: they can hold macros, and nothing here looks for viruses.
            'file' => ['required', new AcceptedFile(FileStore::FROM_OUTSIDE)],
        ];
    }
}
