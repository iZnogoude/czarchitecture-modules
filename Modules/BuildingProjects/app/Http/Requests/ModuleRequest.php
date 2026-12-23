<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/**
 * Error messages are codes: the screens translate them, since the API does not know
 * the member's language.
 */
abstract class ModuleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // RequireAbility already decided.
    }

    public function company(): int
    {
        return (int) $this->header('company');
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'required' => 'required', 'string' => 'invalid', 'integer' => 'invalid', 'array' => 'invalid',
            'in' => 'invalid', 'exists' => 'invalid', 'email' => 'email', 'date_format' => 'date',
            'max' => 'too_long', 'max.string' => 'too_long', 'max.array' => 'too_long', 'unique' => 'duplicate',
            'required_if' => 'required', 'prohibited_unless' => 'invalid', 'boolean' => 'invalid', 'present' => 'invalid',
            'numeric' => 'number', 'decimal' => 'number', 'min' => 'number', 'between' => 'number', 'max.numeric' => 'number',
        ];
    }
}
