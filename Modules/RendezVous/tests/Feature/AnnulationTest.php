<?php

/*
 * Annulation d'un rendez-vous : par le visiteur, avec le lien signé de son e-mail, ou
 * par l'agence depuis son écran. Le créneau redevient libre, l'autre partie est prévenue.
 */

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

use function Pest\Laravel\deleteJson;
use function Pest\Laravel\getJson;
use function Pest\Laravel\postJson;
use function Pest\Laravel\travelTo;

require_once __DIR__.'/../../../.partage-tests/amorce.php';
require_once __DIR__.'/../../../.partage-tests/n8n.php';
require_once __DIR__.'/../outils.php';

uses(TestCase::class, RefreshDatabase::class);

beforeEach(function () {
    travelTo(new DateTimeImmutable('2027-01-11T09:00:00+01:00'));

    ['proprietaire' => $this->proprietaire, 'societe' => $this->societe] = cz_installation('RendezVous');
    config(['rendezvous.societe' => $this->societe, 'rendezvous.url_site' => 'https://site.test']);
    cz_agir_en_tant_que($this->proprietaire, $this->societe);
    cz_brancher_n8n();

    $this->creneau = rdv_ouvrir('2027-01-12T10:30');
    $this->reservation = rdv_reserver($this->creneau);
    $this->jeton = rdv_jeton($this->reservation);
});

function rdvLibres(): array
{
    return array_column(getJson('/api/public/creneaux?type=visio&du=2027-01-11&au=2027-01-17')->assertOk()->json('creneaux'), 'id');
}

it('montre au visiteur le rendez-vous désigné par son lien', function () {
    postJson("/api/public/reservations/{$this->reservation}/consulter", ['jeton' => $this->jeton])
        ->assertOk()
        ->assertExactJson([
            'id' => $this->reservation, 'debut' => '2027-01-12T10:30:00+01:00', 'fin' => '2027-01-12T11:30:00+01:00',
            'type' => 'visio', 'annule' => false, 'annulable' => true,
        ]);
});

it('refuse un lien faux, incomplet ou d\'une autre réservation, sans rien révéler', function () {
    // Ce test enchaîne plus d'envois que la limite par minute : elle est testée ailleurs.
    config(['rendezvous.limites.envoi_par_minute' => 100]);
    $autre = rdv_reserver(rdv_ouvrir('2027-01-13T10:30'));

    foreach ([
        [$this->reservation, 'faux'],
        [$this->reservation, rdv_jeton($autre)],
        ['r_inconnue', $this->jeton],
    ] as [$id, $jeton]) {
        postJson("/api/public/reservations/{$id}/consulter", ['jeton' => $jeton])->assertNotFound()->assertJsonPath('error', 'not_found');
        postJson("/api/public/reservations/{$id}/annuler", ['jeton' => $jeton])->assertNotFound()->assertJsonPath('error', 'not_found');
    }

    postJson("/api/public/reservations/{$this->reservation}/annuler", [])->assertStatus(422)->assertJsonStructure(['details' => ['jeton']]);
    expect(rdvLibres())->not->toContain($this->creneau);
});

it('annule par le lien : le créneau redevient libre et l\'agence est prévenue', function () {
    postJson("/api/public/reservations/{$this->reservation}/annuler", ['jeton' => $this->jeton])
        ->assertOk()->assertJsonPath('annule', true)->assertJsonPath('annulable', false);

    expect(rdvLibres())->toContain($this->creneau);

    $annulations = cz_envois_n8n('rendez-vous.annule');
    expect($annulations)->toHaveCount(1)
        ->and($annulations[0]['donnees']['par'])->toBe('visiteur')
        ->and($annulations[0]['donnees']['rendez_vous']['id'])->toBe($this->reservation)
        ->and($annulations[0]['donnees']['lien_annulation'])->toBeNull()
        ->and(cz_lignes_ics($annulations[0]['donnees']['ics_visiteur']))->toContain('METHOD:CANCEL', 'STATUS:CANCELLED', 'SEQUENCE:1')
        ->and(cz_lignes_ics($annulations[0]['donnees']['ics_agence']))->toContain('METHOD:CANCEL');

    postJson("/api/public/reservations/{$this->reservation}/consulter", ['jeton' => $this->jeton])
        ->assertOk()->assertJsonPath('annule', true)->assertJsonPath('annulable', false);
});

it("n'annule pas deux fois, et ne prévient qu'une fois", function () {
    postJson("/api/public/reservations/{$this->reservation}/annuler", ['jeton' => $this->jeton])->assertOk();
    postJson("/api/public/reservations/{$this->reservation}/annuler", ['jeton' => $this->jeton])
        ->assertStatus(409)->assertJsonPath('error', 'conflict');

    expect(cz_envois_n8n('rendez-vous.annule'))->toHaveCount(1);
});

it("n'annule plus en ligne un rendez-vous commencé", function () {
    travelTo(new DateTimeImmutable('2027-01-12T10:30:00+01:00'));

    postJson("/api/public/reservations/{$this->reservation}/consulter", ['jeton' => $this->jeton])
        ->assertOk()->assertJsonPath('annule', false)->assertJsonPath('annulable', false);
    postJson("/api/public/reservations/{$this->reservation}/annuler", ['jeton' => $this->jeton])->assertStatus(409);
});

it('laisse un autre visiteur réserver le créneau libéré', function () {
    postJson("/api/public/reservations/{$this->reservation}/annuler", ['jeton' => $this->jeton])->assertOk();

    rdv_reserver($this->creneau, ['nom' => 'Sam Durand', 'email' => 'sam@example.test']);
    expect(rdvLibres())->not->toContain($this->creneau);
});

it("permet à l'agence d'annuler : le visiteur est prévenu", function () {
    postJson("/api/v1/rendez-vous/reservations/{$this->reservation}/annulation")->assertOk();

    $semaine = getJson('/api/v1/rendez-vous/creneaux?du=2027-01-11&au=2027-01-17')->assertOk()->json('creneaux');
    expect(collect($semaine)->firstWhere('id', $this->creneau)['reservation'])->toBeNull();

    $annulations = cz_envois_n8n('rendez-vous.annule');
    expect($annulations)->toHaveCount(1)->and($annulations[0]['donnees']['par'])->toBe('agence');

    postJson("/api/v1/rendez-vous/reservations/{$this->reservation}/annulation")->assertStatus(409);
});

it("supprime ensuite le créneau d'une réservation annulée", function () {
    postJson("/api/v1/rendez-vous/reservations/{$this->reservation}/annulation")->assertOk();

    deleteJson("/api/v1/rendez-vous/creneaux/{$this->creneau}")->assertNoContent();
    expect(rdvLibres())->not->toContain($this->creneau);
});

it("refuse l'annulation par l'agence sans la permission, ou d'une autre société", function () {
    cz_agir_en_tant_que(cz_membre_sans_permission($this->societe), $this->societe);
    postJson("/api/v1/rendez-vous/reservations/{$this->reservation}/annulation")->assertForbidden();

    cz_agir_en_tant_que($this->proprietaire, $this->societe);
    $autre = postJson('/api/v1/companies', ['name' => 'Autre agence', 'currency' => DB::table('currencies')->where('code', 'EUR')->value('id'), 'address' => ['country_id' => DB::table('countries')->value('id')]])
        ->assertSuccessful()->json('data.id');
    cz_agir_en_tant_que($this->proprietaire, (int) $autre);
    postJson("/api/v1/rendez-vous/reservations/{$this->reservation}/annulation")->assertNotFound();

    expect(cz_envois_n8n('rendez-vous.annule'))->toBe([]);
});
