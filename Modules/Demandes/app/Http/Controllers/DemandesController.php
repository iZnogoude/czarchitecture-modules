<?php

declare(strict_types=1);

namespace Modules\Demandes\Http\Controllers;

use Carbon\CarbonInterface;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Modules\Demandes\Models\Demande;
use Modules\Demandes\Services\DemandesService;
use Modules\Demandes\Services\QuestionnaireService;

/**
 * Écran de l'architecte : la liste des demandes et leur fiche lisible.
 */
final class DemandesController extends Controller
{
    public function __construct(
        private readonly DemandesService $demandes,
        private readonly QuestionnaireService $questionnaire,
    ) {}

    public function index(Request $request): JsonResponse
    {
        $page = $this->demandes->liste($this->societe($request));

        return response()->json([
            'demandes' => collect($page->items())->map(fn (Demande $d): array => [
                'id' => $d->public_id,
                'recue_le' => $this->iso($d->created_at),
                'source' => $d->source,
                'parcours' => $d->parcours,
                'nom' => trim(($d->prenom ?? '').' '.$d->nom),
                'commune' => is_string($d->reponses['commune'] ?? null) ? $d->reponses['commune'] : null,
                'lue' => $d->lue_le !== null,
            ])->values(),
            'page' => $page->currentPage(),
            'pages' => $page->lastPage(),
            'total' => $page->total(),
        ]);
    }

    public function show(Request $request, string $id): JsonResponse
    {
        $demande = $this->demandes->ouvrir($this->societe($request), $id);

        return response()->json(['demande' => [
            'id' => $demande->public_id,
            'recue_le' => $this->iso($demande->created_at),
            'lue_le' => $demande->lue_le ? $this->iso($demande->lue_le) : null,
            'source' => $demande->source,
            'parcours' => $demande->parcours,
            'contact' => [
                'nom' => $demande->nom,
                'prenom' => $demande->prenom,
                'email' => $demande->email,
                'telephone' => $demande->telephone,
            ],
            'consentement_le' => $this->iso($demande->consentement_le),
            'reponses' => $this->questionnaire->lisible($demande),
        ]]);
    }

    private function societe(Request $request): int
    {
        return (int) $request->header('company');
    }

    private function iso(CarbonInterface $date): string
    {
        return $date->toImmutable()->setTimezone((string) config('demandes.fuseau'))->toIso8601String();
    }
}
