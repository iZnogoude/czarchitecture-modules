<?php

/*
 * Le module ne fait que charger son script et sa feuille sur toutes les pages ; sa
 * logique est testée côté navigateur (tests/js, `node --test`). L'API du portail
 * qu'il appelle est celle du cœur.
 */

use App\Domains\Contacts\Models\Customer;
use App\Domains\Sales\Models\Estimate;
use Illuminate\Foundation\Testing\RefreshDatabase;
use InvoiceShelf\Modules\Registry;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

use function Pest\Laravel\getJson;
use function Pest\Laravel\postJson;

require_once __DIR__.'/../../../.partage-tests/amorce.php';

uses(TestCase::class, RefreshDatabase::class);

it('s\'installe avec son script et sa feuille, sans menu', function () {
    cz_installation('Devis');

    expect(Registry::allScripts())->toHaveKey('devis')
        ->and(Registry::allStyles())->toHaveKey('devis')
        ->and(Registry::allMenu())->not->toHaveKey('devis');
});

/*
 * Contrat avec le cœur : le script lit le devis puis envoie la réponse par ces deux
 * adresses de l'API du portail. Si une montée du cœur les change, ce test le dit.
 */
it('compte sur l\'API du portail pour lire un devis envoyé et y répondre', function (string $reponse) {
    cz_installation('Devis');
    $client = Customer::factory()->create(['enable_portal' => true]);
    $devis = Estimate::factory()->create(['customer_id' => $client->id, 'company_id' => $client->company_id, 'status' => Estimate::STATUS_SENT]);
    Sanctum::actingAs($client, ['*'], 'customer');
    $societe = $client->company->slug;

    getJson("/api/v1/{$societe}/customer/estimates/{$devis->id}")->assertOk()->assertJsonPath('data.status', 'SENT');
    postJson("/api/v1/{$societe}/customer/estimate/{$devis->id}/status", ['status' => $reponse])
        ->assertOk()->assertJsonPath('data.status', $reponse);
})->with(['ACCEPTED', 'REJECTED']);
