<?php

/*
 * Écran de l'architecte : ses créneaux et les rendez-vous réservés, derrière la connexion
 * et la permission du module.
 */

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

use function Pest\Laravel\deleteJson;
use function Pest\Laravel\getJson;
use function Pest\Laravel\postJson;
use function Pest\Laravel\travelTo;

require_once __DIR__.'/../../../.partage-tests/amorce.php';

uses(TestCase::class, RefreshDatabase::class);

beforeEach(function () {
    travelTo(new DateTimeImmutable('2027-01-11T09:00:00+01:00'));

    ['proprietaire' => $this->proprietaire, 'societe' => $this->societe] = cz_installation('RendezVous');
    config(['rendezvous.societe' => $this->societe]);
    cz_agir_en_tant_que($this->proprietaire, $this->societe);
});

function nouveauCreneau(array $champs = []): array
{
    return array_merge(['debut' => '2027-01-12T10:00', 'duree' => 60, 'types' => ['telephone', 'visio']], $champs);
}

it('ouvre un créneau et le montre dans la semaine', function () {
    postJson('/api/v1/rendez-vous/creneaux', nouveauCreneau())
        ->assertCreated()
        ->assertJsonPath('creneau.debut', '2027-01-12T10:00:00+01:00')
        ->assertJsonPath('creneau.fin', '2027-01-12T11:00:00+01:00')
        ->assertJsonPath('creneau.reservation', null);

    getJson('/api/v1/rendez-vous/creneaux?du=2027-01-11&au=2027-01-17')
        ->assertOk()
        ->assertJsonCount(1, 'creneaux')
        ->assertJsonPath('creneaux.0.types', ['telephone', 'visio']);
});

it('refuse deux créneaux qui se chevauchent', function () {
    postJson('/api/v1/rendez-vous/creneaux', nouveauCreneau())->assertCreated();

    postJson('/api/v1/rendez-vous/creneaux', nouveauCreneau(['debut' => '2027-01-12T10:30']))
        ->assertStatus(422)->assertJsonValidationErrors('debut');
});

it('accepte deux créneaux qui se suivent sans se chevaucher', function () {
    postJson('/api/v1/rendez-vous/creneaux', nouveauCreneau())->assertCreated();
    postJson('/api/v1/rendez-vous/creneaux', nouveauCreneau(['debut' => '2027-01-12T11:00']))->assertCreated();
});

it('refuse un créneau dans le passé et des champs invalides', function (array $champs, string $champ) {
    postJson('/api/v1/rendez-vous/creneaux', nouveauCreneau($champs))->assertStatus(422)->assertJsonValidationErrors($champ);
})->with([
    'passé' => [['debut' => '2027-01-11T08:00'], 'debut'],
    'sans type' => [['types' => []], 'types'],
    'type inconnu' => [['types' => ['fax']], 'types.0'],
    'durée trop courte' => [['duree' => 5], 'duree'],
    'date mal formée' => [['debut' => '12/01/2027 10:00'], 'debut'],
]);

it('montre le détail du rendez-vous réservé par un visiteur', function () {
    $id = postJson('/api/v1/rendez-vous/creneaux', nouveauCreneau())->json('creneau.id');
    postJson('/api/public/reservations', [
        'creneau' => $id, 'type' => 'telephone', 'nom' => 'Camille Martin', 'email' => 'camille@example.test',
        'telephone' => '06 00 00 00 00', 'message' => 'Rénovation', 'consentement' => true, 'site_web' => '',
    ])->assertCreated();

    getJson('/api/v1/rendez-vous/creneaux?du=2027-01-12&au=2027-01-12')
        ->assertOk()
        ->assertJsonPath('creneaux.0.reservation.nom', 'Camille Martin')
        ->assertJsonPath('creneaux.0.reservation.type', 'telephone')
        ->assertJsonPath('creneaux.0.reservation.telephone', '06 00 00 00 00')
        ->assertJsonPath('creneaux.0.reservation.message', 'Rénovation');
});

it('supprime un créneau libre mais pas un créneau réservé', function () {
    $libre = postJson('/api/v1/rendez-vous/creneaux', nouveauCreneau())->json('creneau.id');
    $reserve = postJson('/api/v1/rendez-vous/creneaux', nouveauCreneau(['debut' => '2027-01-12T14:00']))->json('creneau.id');
    postJson('/api/public/reservations', [
        'creneau' => $reserve, 'type' => 'visio', 'nom' => 'Camille Martin', 'email' => 'camille@example.test',
        'telephone' => '06 00 00 00 00', 'consentement' => true, 'site_web' => '',
    ])->assertCreated();

    deleteJson("/api/v1/rendez-vous/creneaux/{$libre}")->assertNoContent();
    deleteJson("/api/v1/rendez-vous/creneaux/{$reserve}")->assertStatus(409);

    getJson('/api/v1/rendez-vous/creneaux?du=2027-01-12&au=2027-01-12')->assertJsonCount(1, 'creneaux');
});

it('refuse un membre sans la permission du module (403)', function () {
    cz_agir_en_tant_que(cz_membre_sans_permission($this->societe), $this->societe);

    getJson('/api/v1/rendez-vous/creneaux?du=2027-01-11&au=2027-01-17')->assertForbidden();
    postJson('/api/v1/rendez-vous/creneaux', nouveauCreneau())->assertForbidden();
});

it('refuse un visiteur non connecté (401)', function () {
    $this->app['auth']->forgetGuards();

    $this->withHeaders(['Authorization' => ''])
        ->getJson('/api/v1/rendez-vous/creneaux?du=2027-01-11&au=2027-01-17')
        ->assertUnauthorized();
});

it("ne montre pas les créneaux d'une autre société", function () {
    postJson('/api/v1/rendez-vous/creneaux', nouveauCreneau())->assertCreated();

    $autre = postJson('/api/v1/companies', ['name' => 'Autre agence', 'currency' => \Illuminate\Support\Facades\DB::table('currencies')->where('code', 'EUR')->value('id'), 'address' => ['country_id' => \Illuminate\Support\Facades\DB::table('countries')->value('id')]])
        ->assertSuccessful()->json('data.id');
    cz_agir_en_tant_que($this->proprietaire, (int) $autre);

    getJson('/api/v1/rendez-vous/creneaux?du=2027-01-11&au=2027-01-17')->assertOk()->assertJsonCount(0, 'creneaux');
});
