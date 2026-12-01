<?php

declare(strict_types=1);

namespace Modules\Aide\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Routing\Controller;

/**
 * Ce que le guide ne peut pas savoir à la construction : les réglages du serveur.
 */
final class AideController extends Controller
{
    public function reglages(): JsonResponse
    {
        $contact = trim((string) config('aide.contact'));
        $rappel = config('rendezvous.rappel_heures');

        return response()->json([
            'contact' => $contact === '' ? null : $contact,
            'rappel_heures' => is_int($rappel) && $rappel > 0 ? $rappel : null,
        ]);
    }
}
