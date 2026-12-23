<?php

namespace Modules\BuildingProjects\Http\Requests;

use Modules\BuildingProjects\Rules\AcceptedFile;

class VersionRequest extends ModuleRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'after' => ['required', 'integer', 'min:1'],
            ...$this->fileRules(),
        ];
    }

    /** The amount in hundredths. */
    public function amount(): ?int
    {
        $amount = $this->validated('amount');

        return $amount === null ? null : (int) round((float) $amount * 100);
    }

    /** @return array<string, mixed> */
    protected function fileRules(): array
    {
        return [
            'amount' => ['nullable', 'numeric', 'decimal:0,2', 'between:-999999999,999999999'],
            'file' => ['required', new AcceptedFile],
        ];
    }
}
