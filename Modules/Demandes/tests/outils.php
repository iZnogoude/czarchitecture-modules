<?php

/*
 * Données de test du module Demandes, toutes fictives. Préfixe `dem_` : les fonctions
 * de test sont globales et partagées avec les tests des autres modules.
 */

if (function_exists('dem_contact')) {
    return;
}

function dem_contact(array $champs = []): array
{
    return array_merge([
        'nom' => 'Martin', 'prenom' => 'Camille', 'email' => 'camille@example.test', 'telephone' => '06 00 00 00 00',
    ], $champs);
}

function dem_questionnaire(array $champs = []): array
{
    return array_merge([
        'source' => 'questionnaire',
        'parcours' => 'particulier',
        'reponses' => [
            'qui' => 'particulier', 'commune' => '31000 Villefictive', 'adresse' => '',
            'nature' => ['extension', 'renovation'], 'surfaceActuelle' => 120, 'budget' => ['exact' => 85000],
        ],
        'contact' => dem_contact(),
        'consentement' => true,
        'site_web' => '',
    ], $champs);
}

function dem_message(array $champs = []): array
{
    return array_merge([
        'source' => 'message',
        'reponses' => ['projet' => 'Une extension de 30 m² à l\'arrière.'],
        'contact' => dem_contact(),
        'consentement' => true,
        'site_web' => '',
    ], $champs);
}

/** Importe le questionnaire fictif par la commande d'administration. */
function dem_importer_questionnaire(int $societe): void
{
    test()->artisan('demandes:importer-questionnaire', [
        'fichier' => __DIR__.'/fixtures/site-fictif.json',
        '--societe' => $societe,
    ])->assertSuccessful();
}
