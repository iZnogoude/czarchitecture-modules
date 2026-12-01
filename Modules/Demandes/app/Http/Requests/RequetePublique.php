<?php

declare(strict_types=1);

namespace Modules\Demandes\Http\Requests;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;
use Modules\Demandes\Http\ReponseErreur;

/**
 * Requête des routes publiques : erreurs de validation au format du contrat (422),
 * un message par champ, nommé comme le champ du formulaire du site
 * (`contact.email` → `email`, `reponses.projet` → `projet`).
 */
abstract class RequetePublique extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function failedValidation(Validator $validator): void
    {
        $details = [];
        foreach ($validator->errors()->messages() as $champ => $messages) {
            $segments = explode('.', $champ);
            $nom = in_array($segments[0], ['contact', 'reponses'], true) && isset($segments[1]) ? $segments[1] : $segments[0];
            $details[$nom] ??= $messages[0];
        }

        throw new HttpResponseException(ReponseErreur::json(422, 'validation_error', 'Certains champs sont à corriger.', $details));
    }
}
