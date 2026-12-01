<?php

declare(strict_types=1);

namespace Modules\RendezVous\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/** Création d'un créneau par l'architecte (écran d'administration). */
final class NouveauCreneauRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'debut' => ['required', 'date_format:Y-m-d\TH:i'],
            'duree' => ['required', 'integer', 'min:15', 'max:480'],
            'types' => ['required', 'array', 'min:1'],
            'types.*' => ['string', Rule::in(config('rendezvous.types'))],
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'debut.required' => 'Indiquez la date et l\'heure de début.',
            'debut.date_format' => 'Date et heure attendues au format AAAA-MM-JJTHH:MM.',
            'duree.min' => 'Un créneau dure au moins 15 minutes.',
            'duree.max' => 'Un créneau dure au plus 8 heures.',
            'types.required' => 'Cochez au moins un type de rendez-vous.',
            'types.min' => 'Cochez au moins un type de rendez-vous.',
            'types.*.in' => 'Type de rendez-vous inconnu.',
        ];
    }
}
