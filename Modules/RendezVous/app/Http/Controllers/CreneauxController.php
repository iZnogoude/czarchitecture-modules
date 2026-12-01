<?php

declare(strict_types=1);

namespace Modules\RendezVous\Http\Controllers;

use Carbon\CarbonImmutable;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Routing\Controller;
use Modules\RendezVous\Exceptions\RefusRendezVous;
use Modules\RendezVous\Http\Requests\NouveauCreneauRequest;
use Modules\RendezVous\Models\Creneau;
use Modules\RendezVous\Services\AgendaService;

/**
 * Écran de l'architecte : ses créneaux et les rendez-vous réservés.
 */
final class CreneauxController extends Controller
{
    public function __construct(private readonly AgendaService $agenda) {}

    public function index(Request $request): JsonResponse
    {
        $validees = $request->validate([
            'du' => ['required', 'date_format:Y-m-d'],
            'au' => ['required', 'date_format:Y-m-d', 'after_or_equal:du'],
        ]);

        $creneaux = $this->agenda->creneauxDeLaPeriode($this->societe($request), $validees['du'], $validees['au']);

        return response()->json(['creneaux' => $creneaux->map(fn (Creneau $c): array => $this->presenter($c))->values()]);
    }

    public function store(NouveauCreneauRequest $request): JsonResponse
    {
        try {
            $creneau = $this->agenda->creerCreneau(
                $this->societe($request),
                $request->string('debut')->toString(),
                $request->integer('duree'),
                $request->input('types'),
            );
        } catch (RefusRendezVous $refus) {
            return response()->json([
                'message' => $refus->getMessage(),
                'errors' => array_map(fn (string $m): array => [$m], $refus->details()),
            ], $refus->statut);
        }

        return response()->json(['creneau' => $this->presenter($creneau->load('reservation'))], 201);
    }

    public function destroy(Request $request, string $id): Response|JsonResponse
    {
        try {
            $this->agenda->supprimerCreneau($this->societe($request), $id);
        } catch (RefusRendezVous $refus) {
            return response()->json(['message' => $refus->getMessage()], $refus->statut);
        }

        return response()->noContent();
    }

    /** L'agence annule un rendez-vous ; le visiteur est prévenu par e-mail. */
    public function annulerReservation(Request $request, string $id): JsonResponse
    {
        try {
            $this->agenda->annuler($this->agenda->reservationDeLaSociete($this->societe($request), $id), 'agence');
        } catch (RefusRendezVous $refus) {
            return response()->json(['message' => $refus->getMessage()], $refus->statut);
        }

        return response()->json(['annule' => true]);
    }

    private function societe(Request $request): int
    {
        return (int) $request->header('company');
    }

    /** @return array<string, mixed> */
    private function presenter(Creneau $creneau): array
    {
        $reservation = $creneau->reservation;

        return [
            'id' => $creneau->public_id,
            'debut' => $this->agenda->iso($creneau->debut),
            'fin' => $this->agenda->iso($creneau->fin),
            'types' => $creneau->types,
            'passe' => $creneau->debut->lessThanOrEqualTo(CarbonImmutable::now()),
            'reservation' => $reservation === null ? null : [
                'id' => $reservation->public_id,
                'type' => $reservation->type,
                'nom' => $reservation->nom,
                'email' => $reservation->email,
                'telephone' => $reservation->telephone,
                'message' => $reservation->message,
                'reservee_le' => $this->agenda->iso($reservation->created_at->toImmutable()),
            ],
        ];
    }
}
