<?php

declare(strict_types=1);

namespace Modules\BuildingProjects\Http\Requests;

use Illuminate\Validation\Rule;
use Modules\BuildingProjects\Rules\RegistrationNumber;

final class ContractorRequest extends ModuleRequest
{
    protected function prepareForValidation(): void
    {
        $number = $this->input('registration_number');

        if (is_string($number) && config('buildingprojects.registration') === 'siret') {
            $this->merge(['registration_number' => preg_replace('/\s+/u', '', $number) ?: null]);
        }
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        $option = fn (string $kind) => Rule::exists('bpr_options', 'id')->where('company_id', $this->company())->where('kind', $kind);

        return [
            'name' => ['required', 'string', 'max:200'],
            'type_id' => ['bail', 'required', 'integer', $option('type')],
            'trade_id' => ['bail', 'required', 'integer', $option('trade')],
            'registration_number' => ['nullable', 'string', 'max:40', new RegistrationNumber],
            'address' => ['nullable', 'string', 'max:500'],
            'insurer' => ['nullable', 'string', 'max:200'],
            'insurance_policy' => ['nullable', 'string', 'max:100'],
            'insurance_until' => ['nullable', 'date_format:Y-m-d'],
            'note' => ['nullable', 'string', 'max:5000'],
            'contacts' => ['nullable', 'array', 'max:50'],
            'contacts.*.id' => ['nullable', 'integer'],
            'contacts.*.name' => ['required', 'string', 'max:200'],
            'contacts.*.role' => ['nullable', 'string', 'max:120'],
            'contacts.*.email' => ['nullable', 'string', 'email', 'max:254'],
            'contacts.*.phone' => ['nullable', 'string', 'max:40'],
        ];
    }
}
