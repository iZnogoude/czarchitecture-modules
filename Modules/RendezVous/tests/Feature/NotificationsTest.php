<?php

/*
 * Événements envoyés à n8n (qui envoie les e-mails) : réservation, fichier calendrier,
 * envoi signé et nouvelles tentatives, rappels.
 */

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

use function Pest\Laravel\artisan;
use function Pest\Laravel\postJson;
use function Pest\Laravel\travelTo;

require_once __DIR__.'/../../../.partage-tests/amorce.php';
require_once __DIR__.'/../../../.partage-tests/n8n.php';
require_once __DIR__.'/../outils.php';

uses(TestCase::class, RefreshDatabase::class);

beforeEach(function () {
    travelTo(new DateTimeImmutable('2027-01-11T09:00:00+01:00'));

    ['proprietaire' => $this->proprietaire, 'societe' => $this->societe] = cz_installation('RendezVous');
    config([
        'rendezvous.societe' => $this->societe,
        'rendezvous.agence_email' => 'agence@example.test',
        'rendezvous.url_site' => 'https://site.test',
        'rendezvous.rappel_heures' => null,
    ]);
    cz_agir_en_tant_que($this->proprietaire, $this->societe);
});

it('prévient n8n de la réservation, envoi signé, avec tout ce qu\'il faut pour les e-mails', function () {
    cz_brancher_n8n();
    $creneau = rdv_ouvrir('2027-01-12T10:30');
    $id = rdv_reserver($creneau);

    $envois = cz_envois_n8n('rendez-vous.reserve');
    expect($envois)->toHaveCount(1);
    $donnees = $envois[0]['donnees'];

    expect($envois[0]['id'])->toStartWith('e_')
        ->and($donnees['agence']['email'])->toBe('agence@example.test')
        ->and($donnees['agence']['nom'])->toBeString()->not->toBeEmpty()
        ->and($donnees['rendez_vous'])->toMatchArray([
            'id' => $id,
            'type' => 'visio',
            'type_libelle' => 'Visio',
            'debut' => '2027-01-12T10:30:00+01:00',
            'fin' => '2027-01-12T11:30:00+01:00',
            'debut_texte' => 'mardi 12 janvier 2027 à 10 h 30',
            'duree_minutes' => 60,
            'nom' => 'Camille Martin',
            'email' => 'camille@example.test',
            'telephone' => '06 00 00 00 00',
            'message' => 'Extension de maison',
        ])
        ->and($donnees['lien_annulation'])->toStartWith("https://site.test/rendez-vous/annuler/#r={$id}&j=");
});

it('joint un fichier calendrier valide : celui du visiteur porte le lien d\'annulation', function () {
    cz_brancher_n8n();
    rdv_reserver(rdv_ouvrir('2027-01-12T10:30'));
    $donnees = cz_envois_n8n('rendez-vous.reserve')[0]['donnees'];

    foreach (['ics_visiteur', 'ics_agence'] as $cle) {
        $ics = $donnees[$cle];
        expect($ics)->toStartWith("BEGIN:VCALENDAR\r\n")->toEndWith("END:VCALENDAR\r\n");
        foreach (explode("\r\n", rtrim($ics, "\r\n")) as $ligne) {
            expect(strlen($ligne))->toBeLessThanOrEqual(75);
        }
        expect(cz_lignes_ics($ics))->toContain(
            'METHOD:PUBLISH', 'STATUS:CONFIRMED', 'SEQUENCE:0',
            'DTSTART:20270112T093000Z', 'DTEND:20270112T103000Z',
            'UID:'.$donnees['rendez_vous']['id'].'@localhost',
        );
    }

    $visiteur = implode("\n", cz_lignes_ics($donnees['ics_visiteur']));
    expect($visiteur)->toContain('Annuler ce rendez-vous : '.str_replace(',', '\\,', $donnees['lien_annulation']))
        ->and(implode("\n", cz_lignes_ics($donnees['ics_agence'])))
        ->toContain('Téléphone : 06 00 00 00 00')
        ->not->toContain('#r=');
});

it("garde les événements tant que le secret manque : jamais d'envoi non signé", function () {
    cz_brancher_n8n();
    config(['evenements.secret' => null]);
    rdv_reserver(rdv_ouvrir('2027-01-12T10:30'));
    Http::assertNothingSent();

    config(['evenements.secret' => CZ_N8N_SECRET]);
    artisan('evenements:livrer')->assertSuccessful();

    expect(cz_envois_n8n('rendez-vous.reserve'))->toHaveCount(1);
});

it('retente quand n8n ne répond pas, avec une attente croissante, puis ne renvoie plus', function () {
    cz_brancher_n8n(500, 503, 200);
    rdv_reserver(rdv_ouvrir('2027-01-12T10:30'));
    expect(cz_envois_n8n())->toHaveCount(1); // 1re tentative, en échec

    artisan('evenements:livrer');
    expect(cz_envois_n8n())->toHaveCount(1); // attente d'une minute

    travelTo(new DateTimeImmutable('2027-01-11T09:01:00+01:00'));
    artisan('evenements:livrer');
    expect(cz_envois_n8n())->toHaveCount(2); // 2e tentative, en échec : attente de 2 minutes

    travelTo(new DateTimeImmutable('2027-01-11T09:02:30+01:00'));
    artisan('evenements:livrer');
    expect(cz_envois_n8n())->toHaveCount(2);

    travelTo(new DateTimeImmutable('2027-01-11T09:03:00+01:00'));
    artisan('evenements:livrer');
    expect(cz_envois_n8n())->toHaveCount(3); // livré

    travelTo(new DateTimeImmutable('2027-01-11T10:00:00+01:00'));
    artisan('evenements:livrer');
    expect(cz_envois_n8n())->toHaveCount(3);
    expect(array_unique(array_column(cz_envois_n8n(), 'id')))->toHaveCount(1);
});

it('ne note aucun rappel tant que le délai n\'est pas réglé', function () {
    cz_brancher_n8n();
    rdv_reserver(rdv_ouvrir('2027-01-14T10:00'));

    travelTo(new DateTimeImmutable('2027-01-14T09:00:00+01:00'));
    artisan('rendez-vous:rappels')->assertSuccessful();
    artisan('evenements:livrer');

    expect(cz_envois_n8n('rendez-vous.rappel'))->toBe([]);
});

it('note le rappel une seule fois, dans le délai réglé', function () {
    config(['rendezvous.rappel_heures' => 24]);
    cz_brancher_n8n();
    $id = rdv_reserver(rdv_ouvrir('2027-01-14T10:00'));

    travelTo(new DateTimeImmutable('2027-01-13T09:30:00+01:00')); // 24 h 30 avant
    artisan('rendez-vous:rappels');
    artisan('evenements:livrer');
    expect(cz_envois_n8n('rendez-vous.rappel'))->toBe([]);

    travelTo(new DateTimeImmutable('2027-01-13T10:30:00+01:00')); // 23 h 30 avant
    artisan('rendez-vous:rappels');
    artisan('rendez-vous:rappels');
    artisan('evenements:livrer');

    $rappels = cz_envois_n8n('rendez-vous.rappel');
    expect($rappels)->toHaveCount(1)
        ->and($rappels[0]['donnees']['rendez_vous']['id'])->toBe($id)
        ->and($rappels[0]['donnees']['lien_annulation'])->toContain("#r={$id}&j=");
});

it('ne rappelle ni un rendez-vous pris dans le délai, ni un rendez-vous annulé', function () {
    config(['rendezvous.rappel_heures' => 24]);
    cz_brancher_n8n();
    rdv_reserver(rdv_ouvrir('2027-01-11T20:00')); // pris 11 h avant
    $annule = rdv_reserver(rdv_ouvrir('2027-01-14T10:00'));
    postJson("/api/v1/rendez-vous/reservations/{$annule}/annulation")->assertOk();

    travelTo(new DateTimeImmutable('2027-01-13T10:30:00+01:00'));
    artisan('rendez-vous:rappels');
    travelTo(new DateTimeImmutable('2027-01-11T12:00:00+01:00'));
    artisan('rendez-vous:rappels');
    artisan('evenements:livrer');

    expect(cz_envois_n8n('rendez-vous.rappel'))->toBe([]);
});
