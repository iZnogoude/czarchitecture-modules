<?php

return [
    /*
     * Boîte qui reçoit tous les e-mails du back-office pendant les essais. Vide : le mode
     * test est coupé, chaque e-mail part à son vrai destinataire.
     */
    'vers' => trim((string) env('MAILS_TEST_VERS', '')),
];
