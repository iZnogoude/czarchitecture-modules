<?php

/*
 * Le guide : son entrée de menu et les réglages du serveur qu'il affiche.
 */

use Illuminate\Foundation\Testing\RefreshDatabase;
use InvoiceShelf\Modules\Registry;
use Tests\TestCase;

use function Pest\Laravel\getJson;

require_once __DIR__.'/../../../.partage-tests/amorce.php';

uses(TestCase::class, RefreshDatabase::class);

beforeEach(function () {
    ['proprietaire' => $this->proprietaire, 'societe' => $this->societe] = cz_installation('Aide');
});

it('ajoute une entrée « Aide » dans un groupe à part, sans intitulé', function () {
    expect(Registry::allMenu()['aide'])->toMatchArray([
        'link' => '/admin/modules/aide/guide',
        'icon' => 'LifebuoyIcon',
        'group' => 'aide',
        'group_label' => '',
    ]);
    expect(__('aide::menu.titre', [], 'fr'))->toBe('Aide')->and(__('aide::menu.titre', [], 'en'))->toBe('Help');
});

it('refuse les réglages sans connexion', function () {
    getJson('/api/v1/aide/reglages')->assertUnauthorized();
});

it('rend le contact et le délai de rappel configurés', function () {
    config(['aide.contact' => '  Support : 01 23 45 67 89  ', 'rendezvous.rappel_heures' => 24]);
    cz_agir_en_tant_que($this->proprietaire, $this->societe);

    getJson('/api/v1/aide/reglages')->assertOk()->assertExactJson([
        'contact' => 'Support : 01 23 45 67 89',
        'rappel_heures' => 24,
    ]);
});

it('rend null quand rien n\'est configuré', function () {
    config(['aide.contact' => '', 'rendezvous.rappel_heures' => null]);
    cz_agir_en_tant_que($this->proprietaire, $this->societe);

    getJson('/api/v1/aide/reglages')->assertOk()->assertExactJson([
        'contact' => null,
        'rappel_heures' => null,
    ]);
});
