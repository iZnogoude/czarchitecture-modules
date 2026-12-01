<?php

/*
 * Contrat public du site (docs/api-contrat.md du dépôt du site) : créneaux et réservations.
 * Tout passe par HTTP ; les créneaux sont ouverts par l'API de l'architecte.
 */

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

use function Pest\Laravel\getJson;
use function Pest\Laravel\postJson;
use function Pest\Laravel\travelTo;

require_once __DIR__.'/../../../.partage-tests/amorce.php';

uses(TestCase::class, RefreshDatabase::class);

beforeEach(function () {
    // Lundi 11 janvier 2027, 9 h à Paris.
    travelTo(new DateTimeImmutable('2027-01-11T09:00:00+01:00'));

    ['proprietaire' => $this->proprietaire, 'societe' => $this->societe] = cz_installation('RendezVous');
    config(['rendezvous.societe' => $this->societe]);
    cz_agir_en_tant_que($this->proprietaire, $this->societe);
});

/** Ouvre un créneau par l'écran de l'architecte et rend son identifiant public. */
function ouvrir(string $debut, array $types = ['telephone', 'visio'], int $duree = 60): string
{
    return postJson('/api/v1/rendez-vous/creneaux', ['debut' => $debut, 'duree' => $duree, 'types' => $types])
        ->assertCreated()
        ->json('creneau.id');
}

function reservation(array $champs = []): array
{
    return array_merge([
        'type' => 'visio', 'nom' => 'Camille Martin', 'email' => 'camille@example.test',
        'telephone' => '06 00 00 00 00', 'message' => 'Extension de maison', 'consentement' => true, 'site_web' => '',
    ], $champs);
}

function creneauxLibres(string $type = 'visio', string $du = '2027-01-11', string $au = '2027-01-17'): array
{
    return getJson("/api/public/creneaux?type={$type}&du={$du}&au={$au}")->assertOk()->json('creneaux');
}

it('liste les créneaux libres du type demandé, triés, avec les dates de Paris', function () {
    $tard = ouvrir('2027-01-13T14:00', ['telephone', 'visio', 'presentiel']);
    $tot = ouvrir('2027-01-12T10:30');

    expect(creneauxLibres('visio'))->toBe([
        ['id' => $tot, 'debut' => '2027-01-12T10:30:00+01:00', 'fin' => '2027-01-12T11:30:00+01:00', 'types' => ['telephone', 'visio']],
        ['id' => $tard, 'debut' => '2027-01-13T14:00:00+01:00', 'fin' => '2027-01-13T15:00:00+01:00', 'types' => ['telephone', 'visio', 'presentiel']],
    ]);
});

it("n'affiche ni les autres types, ni les créneaux hors de l'intervalle, ni ceux déjà passés", function () {
    ouvrir('2027-01-12T10:00', ['telephone']);
    ouvrir('2027-01-25T10:00', ['visio']);
    ouvrir('2027-01-11T10:00', ['visio']);
    travelTo(new DateTimeImmutable('2027-01-11T10:30:00+01:00'));

    expect(creneauxLibres('visio'))->toBe([]);
});

it("n'affiche pas les créneaux d'une autre société", function () {
    $devise = DB::table('currencies')->where('code', 'EUR')->value('id');
    $autre = postJson('/api/v1/companies', ['name' => 'Autre agence', 'currency' => $devise, 'address' => ['country_id' => DB::table('countries')->value('id')]])
        ->assertSuccessful()->json('data.id');
    cz_agir_en_tant_que($this->proprietaire, (int) $autre);
    ouvrir('2027-01-12T10:00');

    expect(creneauxLibres('visio'))->toBe([]);
});

it('refuse une recherche invalide avec un 400 au format du contrat', function (string $requete, string $champ) {
    getJson('/api/public/creneaux?'.$requete)
        ->assertStatus(400)
        ->assertJsonPath('error', 'validation_error')
        ->assertJsonStructure(['message', 'details' => [$champ]]);
})->with([
    'type inconnu' => ['type=fax&du=2027-01-11&au=2027-01-17', 'type'],
    'type absent' => ['du=2027-01-11&au=2027-01-17', 'type'],
    'début absent' => ['type=visio&au=2027-01-17', 'du'],
    'fin absente' => ['type=visio&du=2027-01-11', 'au'],
    'date mal formée' => ['type=visio&du=11/01/2027&au=2027-01-17', 'du'],
    'fin avant début' => ['type=visio&du=2027-01-17&au=2027-01-11', 'au'],
    'plus de 31 jours' => ['type=visio&du=2027-01-01&au=2027-02-01', 'au'],
]);

it('accepte un intervalle de 31 jours tout juste', function () {
    getJson('/api/public/creneaux?type=visio&du=2027-01-01&au=2027-01-31')->assertOk();
});

it('réserve un créneau, qui disparaît ensuite des créneaux libres', function () {
    $creneau = ouvrir('2027-01-12T10:30');

    postJson('/api/public/reservations', reservation(['creneau' => $creneau]))
        ->assertCreated()
        ->assertJsonPath('debut', '2027-01-12T10:30:00+01:00')
        ->assertJsonPath('fin', '2027-01-12T11:30:00+01:00')
        ->assertJsonPath('type', 'visio')
        ->assertJson(fn ($json) => $json->where('id', fn (string $id) => str_starts_with($id, 'r_'))->etc());

    expect(creneauxLibres('visio'))->toBe([]);
});

it('ne réserve jamais deux fois le même créneau', function () {
    $creneau = ouvrir('2027-01-12T10:30');
    postJson('/api/public/reservations', reservation(['creneau' => $creneau]))->assertCreated();

    postJson('/api/public/reservations', reservation(['creneau' => $creneau, 'nom' => 'Autre visiteur']))
        ->assertStatus(409)
        ->assertJsonPath('error', 'conflict');

    // L'architecte ne voit qu'une réservation, celle du premier visiteur.
    $creneaux = getJson('/api/v1/rendez-vous/creneaux?du=2027-01-12&au=2027-01-12')->assertOk()->json('creneaux');
    expect($creneaux)->toHaveCount(1)
        ->and($creneaux[0]['reservation']['nom'])->toBe('Camille Martin');
});

it('refuse de réserver un créneau déjà commencé (409)', function () {
    $creneau = ouvrir('2027-01-11T10:00');
    travelTo(new DateTimeImmutable('2027-01-11T10:05:00+01:00'));

    postJson('/api/public/reservations', reservation(['creneau' => $creneau]))->assertStatus(409)->assertJsonPath('error', 'conflict');
});

it('refuse un type que le créneau ne propose pas (422 sur type)', function () {
    $creneau = ouvrir('2027-01-12T10:30', ['telephone']);

    postJson('/api/public/reservations', reservation(['creneau' => $creneau, 'type' => 'presentiel']))
        ->assertStatus(422)->assertJsonPath('error', 'validation_error')->assertJsonStructure(['details' => ['type']]);
});

it('refuse un créneau inconnu (422 sur creneau)', function () {
    postJson('/api/public/reservations', reservation(['creneau' => 'c_inconnu']))
        ->assertStatus(422)->assertJsonStructure(['details' => ['creneau']]);
});

it('détaille chaque champ à corriger (422)', function (array $champs, string $champ) {
    $creneau = ouvrir('2027-01-12T10:30');

    postJson('/api/public/reservations', reservation(['creneau' => $creneau] + $champs))
        ->assertStatus(422)
        ->assertJsonPath('error', 'validation_error')
        ->assertJsonStructure(['message', 'details' => [$champ]]);
})->with([
    'nom vide' => [['nom' => ''], 'nom'],
    'e-mail invalide' => [['email' => 'pas-un-email'], 'email'],
    'téléphone vide' => [['telephone' => ''], 'telephone'],
    'type inconnu' => [['type' => 'fax'], 'type'],
    'sans consentement' => [['consentement' => false], 'consentement'],
]);

it("simule la réservation quand le champ piège est rempli, sans rien enregistrer", function () {
    $creneau = ouvrir('2027-01-12T10:30');

    postJson('/api/public/reservations', reservation(['creneau' => $creneau, 'site_web' => 'https://spam.example']))
        ->assertCreated()
        ->assertJson(fn ($json) => $json->where('id', fn (string $id) => str_starts_with($id, 'r_'))->etc());

    expect(creneauxLibres('visio'))->toHaveCount(1);
});

it('autorise le site déclaré par CORS, et lui seul', function () {
    config(['cors.allowed_origins' => ['https://czarchitecture.fr']]);

    $this->call('OPTIONS', '/api/public/reservations', server: [
        'HTTP_ORIGIN' => 'https://czarchitecture.fr',
        'HTTP_ACCESS_CONTROL_REQUEST_METHOD' => 'POST',
        'HTTP_ACCESS_CONTROL_REQUEST_HEADERS' => 'content-type',
    ])->assertHeader('Access-Control-Allow-Origin', 'https://czarchitecture.fr');

    // Avec une seule origine autorisée, la réponse annonce toujours celle-là : le
    // navigateur refuse alors l'imposteur. Ce qui compte : il n'est jamais autorisé.
    $refus = $this->call('OPTIONS', '/api/public/reservations', server: [
        'HTTP_ORIGIN' => 'https://imposteur.example',
        'HTTP_ACCESS_CONTROL_REQUEST_METHOD' => 'POST',
    ]);
    expect($refus->headers->get('Access-Control-Allow-Origin'))->not->toBe('https://imposteur.example')
        ->and($refus->headers->get('Access-Control-Allow-Origin'))->not->toBe('*');
});

it('limite les réservations à 5 par minute et par adresse IP (429)', function () {
    for ($i = 0; $i < 5; $i++) {
        postJson('/api/public/reservations', reservation(['creneau' => 'c_inconnu']))->assertStatus(422);
    }

    postJson('/api/public/reservations', reservation(['creneau' => 'c_inconnu']))
        ->assertStatus(429)
        ->assertJsonPath('error', 'too_many_requests')
        ->assertHeader('Retry-After');
});

it('limite les recherches de créneaux à 60 par minute et par adresse IP (429)', function () {
    for ($i = 0; $i < 60; $i++) {
        getJson('/api/public/creneaux?type=visio&du=2027-01-11&au=2027-01-17')->assertOk();
    }

    getJson('/api/public/creneaux?type=visio&du=2027-01-11&au=2027-01-17')->assertStatus(429)->assertJsonPath('error', 'too_many_requests');
});
