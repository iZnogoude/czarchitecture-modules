<?php

return [
    /*
     * Société qui reçoit les réservations du site public. Les routes publiques ne
     * portent pas d'en-tête `company` : l'installation en désigne une.
     */
    'societe' => (int) env('SITE_PUBLIC_COMPANY_ID', 1),

    /* Fuseau des dates renvoyées au site et lues dans les paramètres `du` et `au`. */
    'fuseau' => env('SITE_PUBLIC_TIMEZONE', 'Europe/Paris'),

    /* Types de rendez-vous du contrat (docs/api-contrat.md du site). */
    'types' => ['telephone', 'visio', 'presentiel'],

    /* Libellés des types dans les e-mails et le fichier calendrier. */
    'libelles_types' => ['telephone' => 'Téléphone', 'visio' => 'Visio', 'presentiel' => 'Présentiel'],

    /* Adresse de l'agence qui reçoit les notifications (vide : aucune notification à l'agence). */
    'agence_email' => env('NOTIFICATIONS_AGENCE_EMAIL'),

    /* Adresse du site public, pour les liens d'annulation des e-mails. */
    'url_site' => env('SITE_PUBLIC_URL', 'http://localhost:4330'),

    /*
     * Rappel avant le rendez-vous, en heures. Vide : pas de rappel. Le délai est à
     * fixer avec l'agence : aucune valeur par défaut.
     */
    'rappel_heures' => is_numeric(env('RDV_RAPPEL_HEURES')) ? (int) env('RDV_RAPPEL_HEURES') : null,

    /* Intervalle maximal d'une recherche de créneaux, en jours. */
    'intervalle_max_jours' => 31,

    /* Limitation de débit par adresse IP. */
    'limites' => [
        'lecture_par_minute' => (int) env('SITE_PUBLIC_LECTURES_PAR_MINUTE', 60),
        'envoi_par_minute' => (int) env('SITE_PUBLIC_ENVOIS_PAR_MINUTE', 5),
        'envoi_par_heure' => (int) env('SITE_PUBLIC_ENVOIS_PAR_HEURE', 20),
    ],
];
