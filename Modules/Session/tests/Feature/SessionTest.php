<?php

/*
 * Le module ne fait que charger son script sur toutes les pages ; sa logique est
 * testée côté navigateur (tests/js, `node --test`).
 */

use Illuminate\Foundation\Testing\RefreshDatabase;
use InvoiceShelf\Modules\Registry;
use Tests\TestCase;

require_once __DIR__.'/../../../.partage-tests/amorce.php';

uses(TestCase::class, RefreshDatabase::class);

it('s\'installe et déclare son script, sans menu', function () {
    cz_installation('Session');

    expect(Registry::allScripts())->toHaveKey('session')
        ->and(Registry::allMenu())->not->toHaveKey('session');
});
