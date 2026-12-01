<?php

declare(strict_types=1);

namespace Modules\RendezVous\Http\Requests;

/**
 * Jeton du lien d'annulation reçu par e-mail. Envoyé dans le corps (jamais dans
 * l'adresse) : il n'apparaît pas dans les journaux des serveurs.
 */
final class LienAnnulationRequest extends RequetePublique
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'jeton' => ['required', 'string', 'max:100'],
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'jeton.required' => 'Le lien est incomplet.',
            'jeton.max' => 'Le lien est invalide.',
        ];
    }
}
