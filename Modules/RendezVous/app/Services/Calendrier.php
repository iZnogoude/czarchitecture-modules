<?php

declare(strict_types=1);

namespace Modules\RendezVous\Services;

use Carbon\CarbonImmutable;
use Modules\RendezVous\Models\Reservation;

/**
 * Fichier calendrier (iCalendar, RFC 5545) joint aux e-mails : ajout du rendez-vous,
 * ou son retrait quand il est annulé (même UID, METHOD:CANCEL).
 */
final class Calendrier
{
    /**
     * @param  'visiteur'|'agence'  $pour
     * @param  string|null  $lienAnnulation  ajouté pour le visiteur
     */
    public function ics(Reservation $reservation, string $nomAgence, string $pour, bool $annulation = false, ?string $lienAnnulation = null): string
    {
        $creneau = $reservation->creneau;
        $type = (string) (config('rendezvous.libelles_types')[$reservation->type] ?? $reservation->type);

        $titre = $pour === 'visiteur'
            ? "Rendez-vous avec {$nomAgence} ({$type})"
            : "Rendez-vous : {$reservation->nom} ({$type})";

        $description = $pour === 'visiteur'
            ? array_filter([
                "Type : {$type}",
                $reservation->type === 'presentiel' ? 'Lieu : à définir avec l\'agence' : null,
                $lienAnnulation !== null && ! $annulation ? "Annuler ce rendez-vous : {$lienAnnulation}" : null,
            ])
            : array_filter([
                "Type : {$type}",
                "Téléphone : {$reservation->telephone}",
                "E-mail : {$reservation->email}",
                $reservation->message ? "Message : {$reservation->message}" : null,
            ]);

        $lignes = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//czarchitecture-modules//RendezVous//FR',
            'CALSCALE:GREGORIAN',
            'METHOD:'.($annulation ? 'CANCEL' : 'PUBLISH'),
            'BEGIN:VEVENT',
            'UID:'.$reservation->public_id.'@'.$this->domaine(),
            'DTSTAMP:'.$this->utc(CarbonImmutable::now()),
            'DTSTART:'.$this->utc($creneau->debut),
            'DTEND:'.$this->utc($creneau->fin),
            'SEQUENCE:'.($annulation ? 1 : 0),
            'STATUS:'.($annulation ? 'CANCELLED' : 'CONFIRMED'),
            'SUMMARY:'.$this->texte($titre),
            'DESCRIPTION:'.$this->texte(implode("\n", $description)),
            'END:VEVENT',
            'END:VCALENDAR',
        ];

        return implode("\r\n", array_map($this->plier(...), $lignes))."\r\n";
    }

    private function utc(CarbonImmutable $date): string
    {
        return $date->utc()->format('Ymd\THis\Z');
    }

    private function domaine(): string
    {
        return (string) (parse_url((string) config('app.url'), PHP_URL_HOST) ?: 'localhost');
    }

    /** Échappement des valeurs texte (RFC 5545, 3.3.11). */
    private function texte(string $valeur): string
    {
        return str_replace(['\\', ';', ',', "\r\n", "\n"], ['\\\\', '\\;', '\\,', '\\n', '\\n'], $valeur);
    }

    /** Lignes de 75 octets au plus, sans couper un caractère UTF-8 (RFC 5545, 3.1). */
    private function plier(string $ligne): string
    {
        $morceaux = [];
        $courant = '';
        $limite = 75;

        foreach (mb_str_split($ligne) as $caractere) {
            if (strlen($courant) + strlen($caractere) > $limite) {
                $morceaux[] = $courant;
                $courant = '';
                $limite = 74; // la suite commence par une espace
            }
            $courant .= $caractere;
        }
        $morceaux[] = $courant;

        return implode("\r\n ", $morceaux);
    }
}
