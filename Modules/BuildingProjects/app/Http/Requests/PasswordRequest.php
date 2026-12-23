<?php

namespace Modules\BuildingProjects\Http\Requests;

use Closure;

final class PasswordRequest extends ModuleRequest
{
    private const MIN = 12;

    /** Beyond, bcrypt ignores what follows: better to say it. */
    private const MAX_BYTES = 72;

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'token' => ['required', 'string', 'max:200'],
            'password' => ['bail', 'required', 'string', function (string $attribute, string $value, Closure $fail): void {
                if (strlen($value) > self::MAX_BYTES) {
                    $fail('password_long');
                } elseif (mb_strlen($value) < self::MIN || str_contains($value, "\0")) {
                    $fail('password_short');
                } elseif (count(array_unique(mb_str_split($value))) < 5) {
                    $fail('password_simple');
                }
            }],
        ];
    }
}
