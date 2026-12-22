<?php

return [
    /* Société dont le portail prend la charte (la même que celle du site public). */
    'societe' => (int) env('SITE_PUBLIC_COMPANY_ID', 1),

    /* Titre de l'onglet, après celui de la page (« Tableau de bord - CZArchitecture »).
       La carte de connexion affiche « Espace client » (script du module). */
    'titre' => 'CZArchitecture',

    /* Carte de connexion du back-office. Le cœur les affiche aussi sur « mot de passe
       oublié » : le sous-titre doit convenir aux deux. Apostrophe typographique : le cœur échapperait l'autre. */
    'gestion' => [
        'carte' => 'Back-office',
        'sous_titre' => 'Espace de gestion de l’agence',
    ],
];
