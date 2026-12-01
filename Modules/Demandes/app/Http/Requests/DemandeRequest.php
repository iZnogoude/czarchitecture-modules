<?php

declare(strict_types=1);

namespace Modules\Demandes\Http\Requests;

use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

/**
 * Demande du site : questionnaire de découverte ou message court (contrat public).
 */
final class DemandeRequest extends RequetePublique
{
    /** Taille maximale des réponses, une fois encodées en JSON. */
    private const TAILLE_MAX_REPONSES = 20000;

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'source' => ['required', 'string', Rule::in(['questionnaire', 'message'])],
            'parcours' => ['exclude_if:source,message', 'required_if:source,questionnaire', 'nullable', 'string', Rule::in(['particulier', 'pro'])],
            'reponses' => ['required', 'array', 'max:80'],
            'reponses.projet' => ['exclude_unless:source,message', 'required', 'string', 'max:5000'],
            'contact' => ['required', 'array'],
            'contact.nom' => ['required', 'string', 'max:200'],
            'contact.prenom' => ['exclude_if:source,message', 'required', 'string', 'max:200'],
            'contact.email' => ['required', 'string', 'email', 'max:254'],
            'contact.telephone' => ['required', 'string', 'max:40'],
            'consentement' => ['accepted'],
        ];
    }

    /** @return array<string, string> */
    public function messages(): array
    {
        return [
            'source.required' => 'La source de la demande est obligatoire.',
            'source.in' => 'Source de demande inconnue.',
            'parcours.required_if' => 'Le parcours du questionnaire est obligatoire.',
            'parcours.in' => 'Parcours inconnu.',
            'reponses.required' => 'Les réponses sont obligatoires.',
            'reponses.projet.required' => 'Décrivez votre projet en quelques mots.',
            'contact.nom.required' => 'Ce champ est obligatoire.',
            'contact.prenom.required' => 'Ce champ est obligatoire.',
            'contact.email.required' => 'Ce champ est obligatoire.',
            'contact.email.email' => 'Adresse e-mail invalide.',
            'contact.telephone.required' => 'Ce champ est obligatoire.',
            'consentement.accepted' => 'Votre accord est nécessaire pour traiter la demande.',
            'max' => 'Ce champ est trop long.',
        ];
    }

    public function after(): array
    {
        return [function (Validator $validator): void {
            $reponses = $this->input('reponses');
            if (is_array($reponses) && strlen((string) json_encode($reponses)) > self::TAILLE_MAX_REPONSES) {
                $validator->errors()->add('reponses', 'Les réponses sont trop longues.');
            }
        }];
    }
}
