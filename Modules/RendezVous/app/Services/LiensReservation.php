<?php

declare(strict_types=1);

namespace Modules\RendezVous\Services;

use Modules\RendezVous\Models\Reservation;
use RuntimeException;

/**
 * Lien d'annulation signé envoyé au visiteur.
 *
 * Le jeton est un HMAC de l'identifiant de la réservation, calculé avec une clé dérivée
 * de la clé de l'application : rien n'est stocké, il se recalcule pour vérifier. Il ne
 * sert qu'à cette réservation, et ne vaut plus rien une fois le rendez-vous annulé ou
 * commencé (vérifié par AgendaService).
 *
 * Le jeton est placé après `#` dans l'adresse : le navigateur ne l'envoie jamais au
 * serveur du site, il n'apparaît donc pas dans ses journaux.
 */
final class LiensReservation
{
    public function jeton(Reservation $reservation): string
    {
        $brut = hash_hmac('sha256', 'rdv-annulation|'.$reservation->public_id, $this->cle(), true);

        return rtrim(strtr(base64_encode($brut), '+/', '-_'), '=');
    }

    public function valide(Reservation $reservation, string $jeton): bool
    {
        return hash_equals($this->jeton($reservation), $jeton);
    }

    public function annulation(Reservation $reservation): string
    {
        return rtrim((string) config('rendezvous.url_site'), '/')
            .'/rendez-vous/annuler/#r='.$reservation->public_id.'&j='.$this->jeton($reservation);
    }

    private function cle(): string
    {
        $cle = (string) config('app.key');
        if ($cle === '') {
            throw new RuntimeException('APP_KEY manquante : impossible de signer les liens d\'annulation.');
        }

        return hash_hmac('sha256', 'cz-rendezvous-liens', $cle, true);
    }
}
