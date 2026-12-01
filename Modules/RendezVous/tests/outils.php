<?php

/*
 * Outils des tests de notifications et d'annulation. Préfixe `rdv_` : les fonctions
 * de test sont globales et partagées avec les tests des autres modules.
 */

use function Pest\Laravel\postJson;

if (function_exists('rdv_ouvrir')) {
    return;
}

/** Ouvre un créneau par l'écran de l'agence et rend son identifiant public. */
function rdv_ouvrir(string $debut, array $types = ['telephone', 'visio'], int $duree = 60): string
{
    return postJson('/api/v1/rendez-vous/creneaux', ['debut' => $debut, 'duree' => $duree, 'types' => $types])
        ->assertCreated()
        ->json('creneau.id');
}

/** Réserve un créneau depuis le site et rend l'identifiant de la réservation. */
function rdv_reserver(string $creneau, array $champs = []): string
{
    return postJson('/api/public/reservations', array_merge([
        'creneau' => $creneau, 'type' => 'visio', 'nom' => 'Camille Martin', 'email' => 'camille@example.test',
        'telephone' => '06 00 00 00 00', 'message' => 'Extension de maison', 'consentement' => true, 'site_web' => '',
    ], $champs))->assertCreated()->json('id');
}

/** Jeton du lien d'annulation envoyé au visiteur (lu dans l'événement de réservation). */
function rdv_jeton(string $reservation): string
{
    foreach (cz_envois_n8n('rendez-vous.reserve') as $envoi) {
        if ($envoi['donnees']['rendez_vous']['id'] === $reservation) {
            parse_str((string) parse_url($envoi['donnees']['lien_annulation'], PHP_URL_FRAGMENT), $morceaux);

            return $morceaux['j'];
        }
    }

    throw new RuntimeException("Aucun lien d'annulation reçu pour {$reservation}");
}
