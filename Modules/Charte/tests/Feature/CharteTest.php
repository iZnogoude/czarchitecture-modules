<?php

/*
 * Charte du portail client : déclaration des fichiers, contrôle du logo, commande
 * charte:appliquer, effet sur la page du portail et nettoyage à la désinstallation.
 * Le script du navigateur est testé à part (tests/js, `node --test`).
 */

use App\Platform\Operations\Installation\Application\InstallationState;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use InvoiceShelf\Modules\Contracts\Host\SettingsStore;
use InvoiceShelf\Modules\Registry;
use Modules\Charte\Lifecycle\DataCleanup;
use Modules\Charte\Support\Logo;
use Modules\Charte\Support\LogoRefuse;
use Tests\TestCase;

use function Pest\Laravel\get;

require_once __DIR__.'/../../../.partage-tests/amorce.php';

uses(TestCase::class, RefreshDatabase::class);

const SVG_PROPRE = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path fill="#49443e" d="M0 0h10v10H0z"/></svg>';

beforeEach(function () {
    ['societe' => $this->societe] = cz_installation('Charte');
    Storage::fake('public');
    $this->reglages = app(SettingsStore::class);
});

function cz_fichier_logo(string $contenu, string $extension = 'svg'): string
{
    $chemin = tempnam(sys_get_temp_dir(), 'logo').'.'.$extension;
    file_put_contents($chemin, $contenu);

    return $chemin;
}

it('s\'installe avec sa feuille, son script et l\'entrée des mentions', function () {
    expect(Registry::allScripts())->toHaveKey('charte')
        ->and(Registry::allStyles())->toHaveKey('charte')
        ->and(Registry::allMenu())->toHaveKey('charte');
});

it('accepte un PNG et un SVG statique', function () {
    expect(Logo::verifier("\x89PNG\r\n\x1a\n".str_repeat("\0", 20)))->toBe('png')
        ->and(Logo::verifier(SVG_PROPRE))->toBe('svg')
        ->and(Logo::verifier('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><path id="a" d="M0 0"/></defs><use xlink:href="#a"/></svg>'))->toBe('svg');
});

it('refuse un logo dangereux ou illisible', function (string $contenu, string $motif) {
    expect(fn () => Logo::verifier($contenu))->toThrow(LogoRefuse::class, $motif);
})->with([
    'vide' => ['', 'vide'],
    'script' => ['<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>', '<script>'],
    'gestionnaire' => ['<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"/>', 'onload'],
    'foreignObject' => ['<svg xmlns="http://www.w3.org/2000/svg"><foreignObject/></svg>', 'foreignObject'],
    'image extérieure' => ['<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><use xlink:href="https://exemple.test/x.svg#a"/></svg>', 'extérieure'],
    'javascript' => ['<svg xmlns="http://www.w3.org/2000/svg"><a href="javascript:alert(1)"><path d="M0 0"/></a></svg>', 'extérieure'],
    'url externe' => ['<svg xmlns="http://www.w3.org/2000/svg"><path fill="url(https://exemple.test/f)" d="M0 0"/></svg>', 'valeur'],
    'entité' => ['<?xml version="1.0"?><!DOCTYPE svg [<!ENTITY x "y">]><svg xmlns="http://www.w3.org/2000/svg"/>', 'DOCTYPE'],
    'pas un SVG' => ['<html><body/></html>', 'Ni PNG ni SVG'],
    'texte' => ['bonjour', 'Ni PNG ni SVG'],
]);

it('refuse un logo de plus d\'1 Mo', function () {
    expect(fn () => Logo::verifier("\x89PNG\r\n\x1a\n".str_repeat('a', Logo::TAILLE_MAX)))->toThrow(LogoRefuse::class, 'lourd');
});

it('applique thème, titre et logo, et remplace l\'ancien logo', function () {
    $code = Artisan::call('charte:appliquer', ['--logo' => cz_fichier_logo(SVG_PROPRE), '--societe' => $this->societe]);

    expect($code)->toBe(0);
    $logo = $this->reglages->getCompany($this->societe, 'customer_portal_logo');
    expect($this->reglages->getCompany($this->societe, 'customer_portal_theme'))->toBe('czarchitecture')
        ->and($this->reglages->getCompany($this->societe, 'customer_portal_page_title'))->toBe('CZArchitecture')
        ->and($logo)->toMatch('#^charte/logo-[0-9a-f]{12}\.svg$#');
    Storage::disk('public')->assertExists($logo);

    $autre = str_replace('#49443e', '#8f7a65', SVG_PROPRE);
    Artisan::call('charte:appliquer', ['--logo' => cz_fichier_logo($autre), '--societe' => $this->societe]);

    $nouveau = $this->reglages->getCompany($this->societe, 'customer_portal_logo');
    expect($nouveau)->not->toBe($logo)
        ->and(Storage::disk('public')->files('charte'))->toBe([$nouveau]);
});

it('garde le logo en place quand on relance sans --logo', function () {
    Artisan::call('charte:appliquer', ['--logo' => cz_fichier_logo(SVG_PROPRE), '--societe' => $this->societe]);
    $logo = $this->reglages->getCompany($this->societe, 'customer_portal_logo');

    Artisan::call('charte:appliquer', ['--titre' => 'Portail', '--societe' => $this->societe]);

    expect($this->reglages->getCompany($this->societe, 'customer_portal_logo'))->toBe($logo)
        ->and($this->reglages->getCompany($this->societe, 'customer_portal_page_title'))->toBe('Portail');
    Storage::disk('public')->assertExists($logo);
});

it('ne touche à rien si le logo est refusé ou la société inconnue', function () {
    $refuse = Artisan::call('charte:appliquer', ['--logo' => cz_fichier_logo('<svg xmlns="http://www.w3.org/2000/svg" onload="x()"/>'), '--societe' => $this->societe]);
    $inconnue = Artisan::call('charte:appliquer', ['--societe' => 999_999]);
    $absent = Artisan::call('charte:appliquer', ['--logo' => '/nulle/part.svg', '--societe' => $this->societe]);

    expect([$refuse, $inconnue, $absent])->toBe([1, 1, 1])
        ->and($this->reglages->getCompany($this->societe, 'customer_portal_theme'))->toBeNull()
        ->and(Storage::disk('public')->files('charte'))->toBe([]);
});

it('habille la page du portail : classe du thème, titre de l\'onglet, logo', function () {
    Artisan::call('charte:appliquer', ['--logo' => cz_fichier_logo(SVG_PROPRE), '--societe' => $this->societe]);
    $slug = DB::table('companies')->where('id', $this->societe)->value('slug');
    $logo = $this->reglages->getCompany($this->societe, 'customer_portal_logo');
    // Installation terminée : sinon le cœur renvoie vers l'assistant d'installation.
    $this->reglages->putGlobal('profile_complete', InstallationState::COMPLETED);

    get("/{$slug}/customer/login")->assertOk()
        ->assertSee('theme-czarchitecture', false)
        ->assertSee('<title>CZArchitecture</title>', false)
        ->assertSee('window.customer_logo = "/storage/'.$logo.'"', false)
        ->assertSee('/modules/styles/charte', false);
});

it('habille le back-office avec le même logo, et le garde quand on relance sans --logo', function () {
    Artisan::call('charte:appliquer', ['--logo' => cz_fichier_logo(SVG_PROPRE), '--societe' => $this->societe]);
    Artisan::call('charte:appliquer', ['--societe' => $this->societe]);
    $logo = $this->reglages->getCompany($this->societe, 'customer_portal_logo');

    expect($this->reglages->getGlobal('admin_portal_theme'))->toBe('czarchitecture-gestion')
        ->and($this->reglages->getGlobal('admin_page_title'))->toBe('CZArchitecture')
        ->and($this->reglages->getGlobal('login_page_heading'))->toBe('Back-office')
        ->and($this->reglages->getGlobal('admin_portal_logo'))->toBe($logo)
        ->and($this->reglages->getGlobal('login_page_logo'))->toBe($logo);

    $this->reglages->putGlobal('profile_complete', InstallationState::COMPLETED);

    get('/login')->assertOk()
        ->assertSee('theme-czarchitecture-gestion', false)
        ->assertSee('<title>CZArchitecture</title>', false);
});

it('sans logo connu, n\'en déclare pas au back-office', function () {
    Artisan::call('charte:appliquer', ['--societe' => $this->societe]);

    expect($this->reglages->getGlobal('admin_portal_theme'))->toBe('czarchitecture-gestion')
        ->and($this->reglages->getGlobal('admin_portal_logo'))->toBeNull();
});

it('rend au portail et au back-office leur apparence d\'origine à la désinstallation', function () {
    Artisan::call('charte:appliquer', ['--logo' => cz_fichier_logo(SVG_PROPRE), '--societe' => $this->societe]);

    (new DataCleanup)->cleanup();

    foreach (['customer_portal_theme', 'customer_portal_page_title', 'customer_portal_logo'] as $cle) {
        expect($this->reglages->getCompany($this->societe, $cle))->toBeNull();
    }
    foreach (['admin_portal_theme', 'admin_page_title', 'login_page_heading', 'login_page_description', 'admin_portal_logo', 'login_page_logo'] as $cle) {
        expect($this->reglages->getGlobal($cle))->toBeNull();
    }
    expect(Storage::disk('public')->files('charte'))->toBe([]);
});
