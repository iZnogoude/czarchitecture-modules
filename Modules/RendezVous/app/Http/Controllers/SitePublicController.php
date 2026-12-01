<?php

declare(strict_types=1);

namespace Modules\RendezVous\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Routing\Controller;
use Modules\RendezVous\Exceptions\RefusRendezVous;
use Modules\RendezVous\Http\ReponseErreur;
use Modules\RendezVous\Http\Requests\LienAnnulationRequest;
use Modules\RendezVous\Http\Requests\RechercheCreneauxRequest;
use Modules\RendezVous\Http\Requests\ReservationRequest;
use Modules\RendezVous\Models\Creneau;
use Modules\RendezVous\Models\Reservation;
use Modules\RendezVous\Services\AgendaService;

/**
 * Routes publiques appelées par le site (contrat : docs/api-contrat.md du site).
 */
final class SitePublicController extends Controller
{
    public function __construct(private readonly AgendaService $agenda) {}

    public function creneaux(RechercheCreneauxRequest $request): JsonResponse
    {
        $creneaux = $this->agenda->creneauxLibres(
            $this->societe(),
            $request->string('type')->toString(),
            $request->string('du')->toString(),
            $request->string('au')->toString(),
        );

        return response()->json([
            'creneaux' => $creneaux->map(fn (Creneau $creneau): array => [
                'id' => $creneau->public_id,
                'debut' => $this->agenda->iso($creneau->debut),
                'fin' => $this->agenda->iso($creneau->fin),
                'types' => $creneau->types,
            ])->values(),
        ]);
    }

    public function reserver(ReservationRequest $request): JsonResponse
    {
        try {
            $reservation = $this->agenda->reserver($this->societe(), $request->safe()->only([
                'creneau', 'type', 'nom', 'email', 'telephone', 'message',
            ]));
        } catch (RefusRendezVous $refus) {
            return ReponseErreur::json($refus->statut, $refus->codeErreur, $refus->getMessage(), $refus->details());
        }

        return response()->json([
            'id' => $reservation->public_id,
            'debut' => $this->agenda->iso($reservation->creneau->debut),
            'fin' => $this->agenda->iso($reservation->creneau->fin),
            'type' => $reservation->type,
        ], 201);
    }

    /** Page d'annulation du site : ce que désigne le lien reçu par e-mail. */
    public function consulter(LienAnnulationRequest $request, string $id): JsonResponse
    {
        try {
            $reservation = $this->agenda->reservationDuLien($this->societe(), $id, $request->string('jeton')->toString());
        } catch (RefusRendezVous $refus) {
            return ReponseErreur::json($refus->statut, $refus->codeErreur, $refus->getMessage());
        }

        return response()->json($this->presenter($reservation));
    }

    public function annuler(LienAnnulationRequest $request, string $id): JsonResponse
    {
        try {
            $reservation = $this->agenda->annuler(
                $this->agenda->reservationDuLien($this->societe(), $id, $request->string('jeton')->toString()),
                'visiteur',
            );
        } catch (RefusRendezVous $refus) {
            return ReponseErreur::json($refus->statut, $refus->codeErreur, $refus->getMessage());
        }

        return response()->json($this->presenter($reservation));
    }

    /** @return array<string, mixed> */
    private function presenter(Reservation $reservation): array
    {
        return [
            'id' => $reservation->public_id,
            'debut' => $this->agenda->iso($reservation->creneau->debut),
            'fin' => $this->agenda->iso($reservation->creneau->fin),
            'type' => $reservation->type,
            'annule' => $reservation->annulee_le !== null,
            'annulable' => $this->agenda->annulable($reservation),
        ];
    }

    private function societe(): int
    {
        return (int) config('rendezvous.societe');
    }
}
