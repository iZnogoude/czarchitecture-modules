<?php

declare(strict_types=1);

namespace Modules\RendezVous\Http\Requests;

use Illuminate\Validation\Rule;

final class ReservationRequest extends RequetePublique
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'creneau' => ['required', 'string', 'max:40'],
            'type' => ['required', 'string', Rule::in(config('rendezvous.types'))],
            'nom' => ['required', 'string', 'max:200'],
            'email' => ['required', 'string', 'email', 'max:254'],
            'telephone' => ['required', 'string', 'max:40'],
            'message' => ['nullable', 'string', 'max:5000'],
            'consentement' => ['accepted'],
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'creneau.required' => 'Choisissez un créneau.',
            'type.required' => 'Choisissez un type de rendez-vous.',
            'type.in' => 'Choisissez un type de rendez-vous.',
            'nom.required' => 'Ce champ est obligatoire.',
            'email.required' => 'Ce champ est obligatoire.',
            'email.email' => 'Adresse e-mail invalide.',
            'telephone.required' => 'Ce champ est obligatoire.',
            'consentement.accepted' => 'Votre accord est nécessaire pour traiter la demande.',
            'max' => 'Ce champ est trop long.',
        ];
    }
}
