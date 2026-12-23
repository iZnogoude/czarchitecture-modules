<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Rules;

use Closure;
use Illuminate\Contracts\Validation\DataAwareRule;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Support\Arr;

/** Only the office hands an approval over to the contractor. */
final class OfficeHandsOver implements DataAwareRule, ValidationRule
{
    /** @var array<string, mixed> */
    private array $data = [];

    /** @param  array<string, mixed>  $data */
    public function setData(array $data): static
    {
        $this->data = $data;

        return $this;
    }

    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if ($value === 'handover' && Arr::get($this->data, (string) preg_replace('/action$/', 'actor', $attribute)) !== 'office') {
            $fail('office_only');
        }
    }
}
