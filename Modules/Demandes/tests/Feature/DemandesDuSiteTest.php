<?php

/*
 * Contrat public du site (docs/api-contrat.md du dépôt du site) : envoi d'une demande,
 * questionnaire de découverte ou message court. Vérifié par l'écran de l'architecte.
 */

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

use function Pest\Laravel\getJson;
use function Pest\Laravel\postJson;
use function Pest\Laravel\travelTo;

require_once __DIR__.'/../../../.partage-tests/amorce.php';
require_once __DIR__.'/../../../.partage-tests/n8n.php';
require_once __DIR__.'/../outils.php';

uses(TestCase::class, RefreshDatabase::class);

beforeEach(function () {
    travelTo(new DateTimeImmutable('2027-01-11T09:00:00+01:00'));

    ['proprietaire' => $this->proprietaire, 'societe' => $this->societe] = cz_installation('Demandes');
    config(['demandes.societe' => $this->societe]);
    cz_agir_en_tant_que($this->proprietaire, $this->societe);
});

it('enregistre un questionnaire et rend son identifiant public', function () {
    $id = postJson('/api/public/demandes', dem_questionnaire())->assertCreated()->json('id');

    expect($id)->toStartWith('d_');
    getJson('/api/v1/demandes')->assertOk()->assertJsonPath('demandes.0.id', $id)->assertJsonPath('total', 1);
});

it('enregistre un message court sans parcours ni prénom', function () {
    $id = postJson('/api/public/demandes', dem_message(['parcours' => 'pro', 'contact' => dem_contact(['prenom' => 'Ignoré'])]))
        ->assertCreated()->json('id');

    getJson("/api/v1/demandes/{$id}")->assertOk()
        ->assertJsonPath('demande.source', 'message')
        ->assertJsonPath('demande.parcours', null)
        ->assertJsonPath('demande.contact.prenom', null)
        ->assertJsonPath('demande.reponses', [['question' => 'Projet', 'reponse' => 'Une extension de 30 m² à l\'arrière.']]);
});

it('refuse une demande invalide avec un 422 nommant le champ du formulaire', function (array $demande, string $champ) {
    postJson('/api/public/demandes', $demande)
        ->assertStatus(422)
        ->assertJsonPath('error', 'validation_error')
        ->assertJsonStructure(['message', 'details' => [$champ]]);
})->with([
    'source inconnue' => fn () => [dem_questionnaire(['source' => 'telepathie']), 'source'],
    'questionnaire sans parcours' => fn () => [dem_questionnaire(['parcours' => null]), 'parcours'],
    'parcours inconnu' => fn () => [dem_questionnaire(['parcours' => 'martien']), 'parcours'],
    'questionnaire sans prénom' => fn () => [dem_questionnaire(['contact' => dem_contact(['prenom' => ''])]), 'prenom'],
    'sans nom' => fn () => [dem_questionnaire(['contact' => dem_contact(['nom' => ''])]), 'nom'],
    'e-mail invalide' => fn () => [dem_questionnaire(['contact' => dem_contact(['email' => 'pas-une-adresse'])]), 'email'],
    'sans téléphone' => fn () => [dem_message(['contact' => dem_contact(['telephone' => ''])]), 'telephone'],
    'sans consentement' => fn () => [dem_message(['consentement' => false]), 'consentement'],
    'message sans projet' => fn () => [dem_message(['reponses' => ['projet' => '']]), 'projet'],
    'réponses trop longues' => fn () => [dem_questionnaire(['reponses' => ['qui' => 'particulier', 'commune' => str_repeat('a', 20001)]]), 'reponses'],
]);

it("n'exige pas le prénom pour un message court", function () {
    $contact = dem_contact();
    unset($contact['prenom']);

    postJson('/api/public/demandes', dem_message(['contact' => $contact]))->assertCreated();
});

it("simule l'envoi quand le champ piège est rempli, sans rien enregistrer", function () {
    postJson('/api/public/demandes', dem_questionnaire(['site_web' => 'https://spam.example']))
        ->assertCreated()
        ->assertJson(fn ($json) => $json->where('id', fn (string $id) => str_starts_with($id, 'd_'))->etc());

    getJson('/api/v1/demandes')->assertOk()->assertJsonPath('total', 0);
});

it('autorise le site déclaré par CORS, et lui seul', function () {
    config(['cors.allowed_origins' => ['https://czarchitecture.fr']]);

    $this->call('OPTIONS', '/api/public/demandes', server: [
        'HTTP_ORIGIN' => 'https://czarchitecture.fr',
        'HTTP_ACCESS_CONTROL_REQUEST_METHOD' => 'POST',
        'HTTP_ACCESS_CONTROL_REQUEST_HEADERS' => 'content-type',
    ])->assertHeader('Access-Control-Allow-Origin', 'https://czarchitecture.fr');

    $refus = $this->call('OPTIONS', '/api/public/demandes', server: [
        'HTTP_ORIGIN' => 'https://imposteur.example',
        'HTTP_ACCESS_CONTROL_REQUEST_METHOD' => 'POST',
    ]);
    expect($refus->headers->get('Access-Control-Allow-Origin'))->not->toBe('https://imposteur.example')
        ->and($refus->headers->get('Access-Control-Allow-Origin'))->not->toBe('*');
});

it('limite les envois à 5 par minute et par adresse IP (429)', function () {
    for ($i = 0; $i < 5; $i++) {
        postJson('/api/public/demandes', dem_message(['consentement' => false]))->assertStatus(422);
    }

    postJson('/api/public/demandes', dem_message())
        ->assertStatus(429)
        ->assertJsonPath('error', 'too_many_requests')
        ->assertHeader('Retry-After');
});

it('limite les envois à 20 par heure et par adresse IP (429)', function () {
    for ($i = 0; $i < 20; $i++) {
        travelTo(new DateTimeImmutable('2027-01-11T09:00:00+01:00')->modify('+'.($i * 2).' minutes'));
        postJson('/api/public/demandes', dem_message(['consentement' => false]))->assertStatus(422);
    }

    travelTo(new DateTimeImmutable('2027-01-11T09:45:00+01:00'));
    postJson('/api/public/demandes', dem_message())->assertStatus(429);
});

it("prévient n8n de la demande reçue, réponses lisibles, pour le récapitulatif et l'agence", function () {
    config(['demandes.agence_email' => 'agence@example.test']);
    dem_importer_questionnaire($this->societe);
    cz_brancher_n8n();

    $id = postJson('/api/public/demandes', dem_questionnaire())->assertCreated()->json('id');

    $envois = cz_envois_n8n('demande.recue');
    expect($envois)->toHaveCount(1);
    $donnees = $envois[0]['donnees'];
    expect($donnees['agence']['email'])->toBe('agence@example.test')
        ->and($donnees['url_backoffice'])->toEndWith('/admin/modules/demandes/liste')
        ->and($donnees['demande'])->toMatchArray([
            'id' => $id,
            'source' => 'questionnaire',
            'source_libelle' => 'Questionnaire de découverte',
            'parcours' => 'particulier',
            'recue_le' => '2027-01-11T09:00:00+01:00',
            'recue_texte' => 'lundi 11 janvier 2027 à 9 h 00',
            'contact' => ['nom' => 'Martin', 'prenom' => 'Camille', 'email' => 'camille@example.test', 'telephone' => '06 00 00 00 00'],
        ])
        ->and($donnees['demande']['reponses'][0])->toBe(['question' => 'Vous êtes ?', 'reponse' => 'Un particulier']);
});

it("ne prévient personne quand le champ piège est rempli", function () {
    cz_brancher_n8n();
    postJson('/api/public/demandes', dem_message(['site_web' => 'https://spam.example']))->assertCreated();

    expect(cz_envois_n8n())->toBe([]);
});

