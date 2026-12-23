<?php

/*
 * Connexion unique (ConnexionUnique) et chargement du script ; la logique du script est
 * testée côté navigateur (tests/js, `node --test`).
 */

use App\Platform\Operations\Models\Setting;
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

/** Portail et fournisseur d'identité sur le même hôte que le back-office, déjà installé. */
function cz_connexion_unique(string $emetteur = 'https://gestion.exemple.test/authelia'): void
{
    Setting::setSetting('profile_complete', 'COMPLETED');
    config([
        'services.oidc.client_id' => 'backoffice',
        'services.oidc.client_secret' => 'secret-de-test',
        'services.oidc.issuer' => $emetteur,
    ]);
}

const CZ_CONNEXION = 'https://gestion.exemple.test/login';

it('passe la main au portail, en gardant la page demandée', function () {
    cz_installation('Session');
    cz_connexion_unique();

    $this->get(CZ_CONNEXION)->assertRedirect('https://gestion.exemple.test/auth/sso/redirect');
    $this->get(CZ_CONNEXION.'?next=/admin/invoices')
        ->assertRedirect('https://gestion.exemple.test/auth/sso/redirect?next=%2Fadmin%2Finvoices');
});

it('garde l\'écran demandé quand la session manque', function () {
    cz_installation('Session');
    cz_connexion_unique();

    $this->get('https://gestion.exemple.test/admin/estimates?page=2')
        ->assertRedirect('https://gestion.exemple.test/auth/sso/redirect?next=%2Fadmin%2Festimates%3Fpage%3D2');
});

it('affiche la page du cœur quand la liaison vient d\'échouer', function () {
    cz_installation('Session');
    cz_connexion_unique();

    $this->withSession(['sso_login_error' => 'failed'])->get(CZ_CONNEXION)->assertOk();
});

it('ferme aussi la session du portail à la déconnexion', function () {
    cz_installation('Session');
    cz_connexion_unique();

    $this->get(CZ_CONNEXION.'?deconnexion=1')
        ->assertRedirect('https://gestion.exemple.test/authelia/logout?rd=https%3A%2F%2Fgestion.exemple.test%2F');
});

it('ne change rien sans OIDC, ni quand le fournisseur est sur un autre hôte', function () {
    cz_installation('Session');
    cz_connexion_unique();
    config(['services.oidc.client_id' => null]);
    $this->get(CZ_CONNEXION)->assertOk();

    cz_connexion_unique('https://ailleurs.exemple.test/authelia');
    $this->get(CZ_CONNEXION)->assertOk();
    $this->get(CZ_CONNEXION.'?deconnexion=1')->assertOk();
});

it('laisse une personne déjà connectée aller au tableau de bord', function () {
    ['proprietaire' => $proprietaire] = cz_installation('Session');
    cz_connexion_unique();

    $reponse = $this->actingAs($proprietaire, 'web')->get(CZ_CONNEXION);
    expect($reponse->headers->get('Location'))->toEndWith('/admin/dashboard');
});
