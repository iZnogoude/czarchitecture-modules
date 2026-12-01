<?php

declare(strict_types=1);

namespace Modules\RendezVous\Services;

use Illuminate\Support\Facades\DB;
use Modules\Evenements\Services\Journal;
use Modules\RendezVous\Models\Reservation;

/**
 * Événements du module, notés dans le journal (module Evenements) puis poussés à n8n,
 * qui envoie les e-mails. Les données suffisent à n8n : il n'a pas à rappeler l'API.
 *
 * Types : `rendez-vous.reserve`, `rendez-vous.annule`, `rendez-vous.rappel`.
 */
final class Notifications
{
    public function __construct(
        private readonly Journal $journal,
        private readonly Calendrier $calendrier,
        private readonly LiensReservation $liens,
    ) {}

    public function reserve(Reservation $reservation): void
    {
        $this->noter($reservation, 'rendez-vous.reserve', annulation: false);
    }

    /** @param  'visiteur'|'agence'  $par */
    public function annule(Reservation $reservation, string $par): void
    {
        $this->noter($reservation, 'rendez-vous.annule', annulation: true, extra: ['par' => $par]);
    }

    public function rappel(Reservation $reservation): void
    {
        $this->noter($reservation, 'rendez-vous.rappel', annulation: false);
    }

    /** @param  array<string, mixed>  $extra */
    private function noter(Reservation $reservation, string $type, bool $annulation, array $extra = []): void
    {
        $agence = (string) (DB::table('companies')->where('id', $reservation->company_id)->value('name') ?? '');
        $lien = $annulation ? null : $this->liens->annulation($reservation);

        $this->journal->noter($reservation->company_id, $type, array_merge($extra, [
            'agence' => [
                'nom' => $agence,
                'email' => config('rendezvous.agence_email') ?: null,
            ],
            'rendez_vous' => $this->rendezVous($reservation),
            'lien_annulation' => $lien,
            'lien_nouveau_rendez_vous' => rtrim((string) config('rendezvous.url_site'), '/').'/contact/#rdv',
            'ics_visiteur' => $this->calendrier->ics($reservation, $agence, 'visiteur', $annulation, $lien),
            'ics_agence' => $this->calendrier->ics($reservation, $agence, 'agence', $annulation),
        ]));
    }

    /** @return array<string, mixed> */
    private function rendezVous(Reservation $reservation): array
    {
        $creneau = $reservation->creneau;
        $fuseau = (string) config('rendezvous.fuseau');
        $debut = $creneau->debut->setTimezone($fuseau)->locale('fr');

        return [
            'id' => $reservation->public_id,
            'type' => $reservation->type,
            'type_libelle' => (string) (config('rendezvous.libelles_types')[$reservation->type] ?? $reservation->type),
            'debut' => $debut->toIso8601String(),
            'fin' => $creneau->fin->setTimezone($fuseau)->toIso8601String(),
            // Texte prêt pour l'e-mail : « mardi 12 janvier 2027 à 10 h 30 ».
            'debut_texte' => $debut->isoFormat('dddd D MMMM YYYY [à] H [h] mm'),
            'duree_minutes' => (int) $creneau->debut->diffInMinutes($creneau->fin),
            'nom' => $reservation->nom,
            'email' => $reservation->email,
            'telephone' => $reservation->telephone,
            'message' => $reservation->message,
        ];
    }
}
