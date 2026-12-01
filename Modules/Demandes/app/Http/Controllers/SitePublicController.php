<?php

declare(strict_types=1);

namespace Modules\Demandes\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Routing\Controller;
use Modules\Demandes\Http\Requests\DemandeRequest;
use Modules\Demandes\Services\DemandesService;

/**
 * Route publique appelée par le site (contrat : docs/api-contrat.md du site).
 */
final class SitePublicController extends Controller
{
    public function __construct(private readonly DemandesService $demandes) {}

    public function envoyer(DemandeRequest $request): JsonResponse
    {
        $demande = $this->demandes->enregistrer((int) config('demandes.societe'), $request->validated());

        return response()->json(['id' => $demande->public_id], 201);
    }
}
