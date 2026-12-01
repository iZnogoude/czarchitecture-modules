<?php

declare(strict_types=1);

namespace Modules\RendezVous\Http\Requests;

use Illuminate\Contracts\Validation\Validator;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\Exceptions\HttpResponseException;
use Modules\RendezVous\Http\ReponseErreur;

/**
 * Requête des routes publiques : erreurs de validation au format du contrat,
 * un message par champ. 400 pour une lecture, 422 pour un envoi.
 */
abstract class RequetePublique extends FormRequest
{
    protected int $statutErreur = 422;

    public function authorize(): bool
    {
        return true;
    }

    protected function failedValidation(Validator $validator): void
    {
        $details = [];
        foreach ($validator->errors()->messages() as $champ => $messages) {
            $details[explode('.', $champ)[0]] ??= $messages[0];
        }

        throw new HttpResponseException(ReponseErreur::json(
            $this->statutErreur,
            'validation_error',
            $this->statutErreur === 400 ? 'Paramètres de recherche invalides.' : 'Certains champs sont à corriger.',
            $details,
        ));
    }
}
