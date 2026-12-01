<?php

declare(strict_types=1);

namespace Modules\RendezVous\Http;

use Illuminate\Http\JsonResponse;

/**
 * Format d'erreur du contrat public : { error, message, details }.
 */
final class ReponseErreur
{
    /** @param  array<string, string>  $details */
    public static function json(int $statut, string $code, string $message, array $details = []): JsonResponse
    {
        $corps = ['error' => $code, 'message' => $message];

        if ($details !== []) {
            $corps['details'] = $details;
        }

        return new JsonResponse($corps, $statut);
    }
}
