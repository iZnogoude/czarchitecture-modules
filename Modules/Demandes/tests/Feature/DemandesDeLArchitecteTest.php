<?php

/*
 * Écran de l'architecte : la liste des demandes reçues et leur fiche lisible, derrière la
 * connexion et la permission du module.
 */

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

use function Pest\Laravel\getJson;
use function Pest\Laravel\postJson;
use function Pest\Laravel\travelTo;

require_once __DIR__.'/../../../.partage-tests/amorce.php';
require_once __DIR__.'/../outils.php';

uses(TestCase::class, RefreshDatabase::class);

beforeEach(function () {
    travelTo(new DateTimeImmutable('2027-01-11T09:00:00+01:00'));

    ['proprietaire' => $this->proprietaire, 'societe' => $this->societe] = cz_installation('Demandes');
    config(['demandes.societe' => $this->societe]);
    cz_agir_en_tant_que($this->proprietaire, $this->societe);
});

it('liste les demandes, la plus récente en premier, non lues', function () {
    $ancienne = postJson('/api/public/demandes', dem_message())->assertCreated()->json('id');
    travelTo(new DateTimeImmutable('2027-01-12T14:30:00+01:00'));
    $recente = postJson('/api/public/demandes', dem_questionnaire())->assertCreated()->json('id');

    getJson('/api/v1/demandes')->assertOk()->assertExactJson([
        'demandes' => [
            ['id' => $recente, 'recue_le' => '2027-01-12T14:30:00+01:00', 'source' => 'questionnaire', 'parcours' => 'particulier', 'nom' => 'Camille Martin', 'commune' => '31000 Villefictive', 'lue' => false],
            ['id' => $ancienne, 'recue_le' => '2027-01-11T09:00:00+01:00', 'source' => 'message', 'parcours' => null, 'nom' => 'Martin', 'commune' => null, 'lue' => false],
        ],
        'page' => 1, 'pages' => 1, 'total' => 2,
    ]);
});

it('pagine par 25', function () {
    config(['demandes.limites' => ['envoi_par_minute' => 100, 'envoi_par_heure' => 100]]);
    for ($i = 0; $i < 26; $i++) {
        postJson('/api/public/demandes', dem_message())->assertCreated();
    }

    getJson('/api/v1/demandes?page=2')->assertOk()
        ->assertJsonCount(1, 'demandes')
        ->assertJsonPath('page', 2)->assertJsonPath('pages', 2)->assertJsonPath('total', 26);
});

it('montre les réponses du questionnaire avec les libellés vus par le visiteur', function () {
    dem_importer_questionnaire($this->societe);
    $reponses = dem_questionnaire()['reponses'] + ['ajoutParLeSite' => 'oui'];
    $id = postJson('/api/public/demandes', dem_questionnaire(['reponses' => $reponses]))->assertCreated()->json('id');

    getJson("/api/v1/demandes/{$id}")->assertOk()
        ->assertJsonPath('demande.contact', ['nom' => 'Martin', 'prenom' => 'Camille', 'email' => 'camille@example.test', 'telephone' => '06 00 00 00 00'])
        ->assertJsonPath('demande.consentement_le', '2027-01-11T09:00:00+01:00')
        ->assertJsonPath('demande.reponses', [
            ['question' => 'Vous êtes ?', 'reponse' => 'Un particulier'],
            ['question' => 'Où ? — Commune', 'reponse' => '31000 Villefictive'],
            ['question' => 'Quel projet ?', 'reponse' => 'Extension, Rénovation'],
            ['question' => 'Surface actuelle ?', 'reponse' => "120\u{202F}m²"],
            ['question' => 'Budget ?', 'reponse' => "85\u{202F}000\u{202F}€"],
            // Une réponse que le questionnaire importé ne connaît pas n'est jamais perdue.
            ['question' => 'ajoutParLeSite', 'reponse' => 'oui'],
        ]);
});

it("montre une surface inconnue et une tranche de budget par leur libellé", function () {
    dem_importer_questionnaire($this->societe);
    $reponses = ['qui' => 'particulier', 'commune' => 'Villefictive', 'surfaceActuelle' => 'inconnu', 'budget' => 'moins50'];
    $id = postJson('/api/public/demandes', dem_questionnaire(['reponses' => $reponses]))->assertCreated()->json('id');

    expect(getJson("/api/v1/demandes/{$id}")->json('demande.reponses'))->toContain(
        ['question' => 'Surface actuelle ?', 'reponse' => 'Je ne sais pas'],
        ['question' => 'Budget ?', 'reponse' => 'Moins de 50 000 €'],
    );
});

it('prend la question du parcours de la demande', function () {
    dem_importer_questionnaire($this->societe);
    $id = postJson('/api/public/demandes', dem_questionnaire(['parcours' => 'pro', 'reponses' => ['qui' => 'pro', 'nature' => ['bureaux']]]))
        ->assertCreated()->json('id');

    getJson("/api/v1/demandes/{$id}")->assertOk()->assertJsonPath('demande.reponses', [
        ['question' => 'Vous êtes ?', 'reponse' => 'Une entreprise'],
        ['question' => 'Quel projet professionnel ?', 'reponse' => 'Bureaux'],
    ]);
});

it('montre les réponses brutes tant que le questionnaire n\'est pas importé', function () {
    $id = postJson('/api/public/demandes', dem_questionnaire(['reponses' => ['qui' => 'particulier', 'nature' => ['extension']]]))
        ->assertCreated()->json('id');

    getJson("/api/v1/demandes/{$id}")->assertOk()->assertJsonPath('demande.reponses', [
        ['question' => 'qui', 'reponse' => 'particulier'],
        ['question' => 'nature', 'reponse' => '["extension"]'],
    ]);
});

it('marque la demande comme lue à sa première ouverture, et seulement à la première', function () {
    $id = postJson('/api/public/demandes', dem_message())->assertCreated()->json('id');

    travelTo(new DateTimeImmutable('2027-01-11T10:15:00+01:00'));
    getJson("/api/v1/demandes/{$id}")->assertOk()->assertJsonPath('demande.lue_le', '2027-01-11T10:15:00+01:00');

    travelTo(new DateTimeImmutable('2027-01-12T08:00:00+01:00'));
    getJson("/api/v1/demandes/{$id}")->assertOk()->assertJsonPath('demande.lue_le', '2027-01-11T10:15:00+01:00');
    getJson('/api/v1/demandes')->assertJsonPath('demandes.0.lue', true);
});

it('répond 404 pour une demande inconnue', function () {
    getJson('/api/v1/demandes/d_inconnue')->assertNotFound();
});

it('refuse un fichier de questionnaire illisible ou sans questions', function () {
    $this->artisan('demandes:importer-questionnaire', ['fichier' => '/nulle/part.json'])->assertFailed();

    $vide = tempnam(sys_get_temp_dir(), 'q');
    file_put_contents($vide, '{"pageContact": {}}');
    $this->artisan('demandes:importer-questionnaire', ['fichier' => $vide])->assertFailed();
    unlink($vide);
});

it('refuse un membre sans la permission du module (403)', function () {
    $id = postJson('/api/public/demandes', dem_message())->assertCreated()->json('id');
    cz_agir_en_tant_que(cz_membre_sans_permission($this->societe), $this->societe);

    getJson('/api/v1/demandes')->assertForbidden();
    getJson("/api/v1/demandes/{$id}")->assertForbidden();
});

it('refuse un visiteur non connecté (401)', function () {
    $this->app['auth']->forgetGuards();

    $this->withHeaders(['Authorization' => ''])->getJson('/api/v1/demandes')->assertUnauthorized();
});

it("ne montre pas les demandes d'une autre société", function () {
    $id = postJson('/api/public/demandes', dem_message())->assertCreated()->json('id');

    $autre = postJson('/api/v1/companies', ['name' => 'Autre agence', 'currency' => DB::table('currencies')->where('code', 'EUR')->value('id'), 'address' => ['country_id' => DB::table('countries')->value('id')]])
        ->assertSuccessful()->json('data.id');
    cz_agir_en_tant_que($this->proprietaire, (int) $autre);

    getJson('/api/v1/demandes')->assertOk()->assertJsonPath('total', 0);
    getJson("/api/v1/demandes/{$id}")->assertNotFound();
});
