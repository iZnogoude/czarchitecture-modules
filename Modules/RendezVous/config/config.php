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

    /* Intervalle maximal d'une recherche de créneaux, en jours. */
    'intervalle_max_jours' => 31,

    /* Limitation de débit par adresse IP. */
    'limites' => [
        'lecture_par_minute' => (int) env('SITE_PUBLIC_LECTURES_PAR_MINUTE', 60),
        'envoi_par_minute' => (int) env('SITE_PUBLIC_ENVOIS_PAR_MINUTE', 5),
        'envoi_par_heure' => (int) env('SITE_PUBLIC_ENVOIS_PAR_HEURE', 20),
    ],
];
