<?php

return [
    /*
     * Société qui reçoit les demandes du site public. Les routes publiques ne portent
     * pas d'en-tête `company` : l'installation en désigne une.
     */
    'societe' => (int) env('SITE_PUBLIC_COMPANY_ID', 1),

    /* Adresse de l'agence qui reçoit les notifications (vide : aucune notification à l'agence). */
    'agence_email' => env('NOTIFICATIONS_AGENCE_EMAIL'),

    /* Fuseau des dates montrées à l'architecte. */
    'fuseau' => env('SITE_PUBLIC_TIMEZONE', 'Europe/Paris'),

    /* Limitation de débit par adresse IP. */
    'limites' => [
        'envoi_par_minute' => (int) env('SITE_PUBLIC_ENVOIS_PAR_MINUTE', 5),
        'envoi_par_heure' => (int) env('SITE_PUBLIC_ENVOIS_PAR_HEURE', 20),
    ],
];
