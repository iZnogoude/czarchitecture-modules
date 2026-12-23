<?php

/*
 * Mode test des e-mails : de vrais envois, relus dans le transport en mémoire.
 */

use App\Domains\Contacts\Models\Customer;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Mail\Message;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Mail;
use Symfony\Component\Mailer\SentMessage;
use Tests\TestCase;

use function Pest\Laravel\getJson;
use function Pest\Laravel\postJson;

require_once __DIR__.'/../../../.partage-tests/amorce.php';

uses(TestCase::class, RefreshDatabase::class);

beforeEach(function () {
    ['proprietaire' => $this->proprietaire, 'societe' => $this->societe] = cz_installation('MailsTest');
    config(['mail.default' => 'array', 'mailstest.vers' => 'essais@exemple.test']);
    Mail::purge();
    Customer::factory()->create(['company_id' => $this->societe, 'email' => 'Client@exemple.test']);
});

function cz_envoyer(string $a, ?Closure $plus = null): SentMessage
{
    Mail::raw('Bonjour https://exemple.test/lien', function (Message $m) use ($a, $plus): void {
        $m->to($a)->subject('Votre devis');
        $plus && $plus($m);
    });

    return Mail::mailer()->getSymfonyTransport()->messages()->last();
}

function cz_destinataires(SentMessage $m): array
{
    return array_map(fn ($a) => $a->getAddress(), $m->getEnvelope()->getRecipients());
}

it('envoie tout à la boîte de test, avec le destinataire réel dans l\'objet', function () {
    $m = cz_envoyer('client@exemple.test');

    expect(cz_destinataires($m))->toBe(['essais@exemple.test'])
        ->and($m->getOriginalMessage()->getSubject())->toBe('[CLIENT] Votre devis')
        ->and($m->getOriginalMessage()->getTo()[0]->getName())->toBe('pour client@exemple.test')
        ->and($m->getOriginalMessage()->getTextBody())->toBe('Bonjour https://exemple.test/lien');
});

it('reconnaît l\'agence et les inconnus', function () {
    expect(cz_envoyer($this->proprietaire->email)->getOriginalMessage()->getSubject())->toStartWith('[AGENCE] ')
        ->and(cz_envoyer('essais@exemple.test')->getOriginalMessage()->getSubject())->toStartWith('[AGENCE] ')
        ->and(cz_envoyer('inconnu@exemple.test')->getOriginalMessage()->getSubject())->toStartWith('[AUTRE] ');
});

it('reconnaît une entreprise', function () {
    Artisan::call('install:module', ['module' => 'BuildingProjects', 'version' => '0.0.0-test']);
    cz_agir_en_tant_que($this->proprietaire, $this->societe);
    $listes = getJson('/api/v1/building-projects/options')->json();
    postJson('/api/v1/building-projects/contractors', [
        'name' => 'Maçonnerie', 'type_id' => $listes['types'][0]['id'], 'trade_id' => $listes['trades'][0]['id'],
        'contacts' => [['name' => 'Paul', 'email' => 'paul@exemple.test']],
    ])->assertCreated();

    expect(cz_envoyer('Paul@exemple.test')->getOriginalMessage()->getSubject())->toBe('[ENTREPRISE] Votre devis');
});

it('ne laisse passer aucune copie', function () {
    $m = cz_envoyer('client@exemple.test', fn (Message $x) => $x->cc('copie@exemple.test')->bcc('cache@exemple.test'));

    expect(cz_destinataires($m))->toBe(['essais@exemple.test'])
        ->and($m->getOriginalMessage()->getSubject())->toBe('[CLIENT+AUTRE] Votre devis')
        ->and($m->toString())->not->toContain('Cc:');
});

it('ne fait rien une fois coupé', function () {
    config(['mailstest.vers' => '']);
    $m = cz_envoyer('client@exemple.test', fn (Message $x) => $x->cc('copie@exemple.test'));

    expect(cz_destinataires($m))->toBe(['client@exemple.test', 'copie@exemple.test'])
        ->and($m->getOriginalMessage()->getSubject())->toBe('Votre devis');
});

it('n\'envoie rien plutôt qu\'au mauvais endroit si la boîte est mal écrite', function () {
    config(['mailstest.vers' => 'pas une adresse']);

    expect(fn () => cz_envoyer('client@exemple.test'))->toThrow(Exception::class);
});
