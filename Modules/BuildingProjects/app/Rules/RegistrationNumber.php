<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Rules;

use Closure;
use Illuminate\Contracts\Validation\ValidationRule;

/**
 * French SIRET, only when the installation asks for it: 14 digits, Luhn check. La
 * Poste's establishments (SIREN 356000000) follow their own rule: digits sum to a
 * multiple of 5.
 */
final class RegistrationNumber implements ValidationRule
{
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if (config('buildingprojects.registration') === 'siret' && ! self::isSiret((string) $value)) {
            $fail('siret');
        }
    }

    public static function isSiret(string $number): bool
    {
        if (preg_match('/^\d{14}$/D', $number) !== 1) {
            return false;
        }

        $digits = array_map(intval(...), str_split($number));
        if (str_starts_with($number, '356000000') && array_sum($digits) % 5 === 0) {
            return true;
        }

        $sum = 0;
        foreach ($digits as $i => $digit) {
            $double = $i % 2 === 0 ? $digit * 2 : $digit;
            $sum += $double > 9 ? $double - 9 : $double;
        }

        return $sum > 0 && $sum % 10 === 0;
    }
}
