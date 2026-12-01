<?php

return [
    /*
     * Webhook n8n qui reçoit les événements. Vide : rien n'est envoyé, les événements
     * attendent dans le journal.
     */
    'webhook_url' => env('N8N_WEBHOOK_EVENEMENTS'),

    /*
     * Secret partagé avec n8n pour signer chaque envoi (HMAC-SHA256). Sans secret,
     * rien n'est envoyé : jamais d'envoi non signé.
     */
    'secret' => env('N8N_WEBHOOK_SECRET'),

    /* Délai maximal d'une réponse de n8n, en secondes. */
    'delai_reponse' => 10,

    /* Nombre d'événements envoyés par passage. */
    'lot' => 20,

    /* Attente maximale entre deux tentatives, en minutes (1, 2, 4… plafonné). */
    'attente_max_minutes' => 60,
];
