<?php

declare(strict_types=1);

namespace Modules\RendezVous\Http\Requests;

use Carbon\CarbonImmutable;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

final class RechercheCreneauxRequest extends RequetePublique
{
    protected int $statutErreur = 400;

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'type' => ['required', 'string', Rule::in(config('rendezvous.types'))],
            'du' => ['required', 'date_format:Y-m-d'],
            'au' => ['required', 'date_format:Y-m-d', 'after_or_equal:du'],
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'type.required' => 'Le type de rendez-vous est obligatoire.',
            'type.in' => 'Type de rendez-vous inconnu.',
            'du.required' => 'La date de début est obligatoire.',
            'du.date_format' => 'La date de début doit être au format AAAA-MM-JJ.',
            'au.required' => 'La date de fin est obligatoire.',
            'au.date_format' => 'La date de fin doit être au format AAAA-MM-JJ.',
            'au.after_or_equal' => 'La date de fin doit suivre la date de début.',
        ];
    }

    public function after(): array
    {
        return [function (Validator $validator): void {
            if ($validator->errors()->isNotEmpty()) {
                return;
            }

            $jours = CarbonImmutable::parse($this->input('du'))->diffInDays(CarbonImmutable::parse($this->input('au'))) + 1;
            $maximum = (int) config('rendezvous.intervalle_max_jours');

            if ($jours > $maximum) {
                $validator->errors()->add('au', "L'intervalle ne peut pas dépasser {$maximum} jours.");
            }
        }];
    }
}
