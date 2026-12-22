<?php

/*
 * Devis PDF : commande charte:devis (modèle, réglages, mentions, prestations), page de
 * réglages des mentions, contenu du document et retour au modèle du cœur.
 */

use App\Domains\Accounts\Models\CompanySetting;
use App\Domains\Contacts\Models\Customer;
use App\Domains\Money\Models\Currency;
use App\Domains\Sales\Models\Estimate;
use App\Domains\Sales\Models\EstimateItem;
use App\Platform\Pdf\Rendering\PdfTemplateUtils;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use InvoiceShelf\Modules\Contracts\Host\SettingsStore;
use Modules\Charte\Lifecycle\DataCleanup;
use Modules\Charte\Support\Documents;
use Tests\TestCase;

use function Pest\Laravel\getJson;
use function Pest\Laravel\postJson;
use function Pest\Laravel\putJson;

require_once __DIR__.'/../../../.partage-tests/amorce.php';

uses(TestCase::class, RefreshDatabase::class);

beforeEach(function () {
    ['societe' => $this->societe, 'proprietaire' => $this->proprietaire] = cz_installation('Charte');
    Storage::fake('public');
    // Dossier à part, et la vue du cœur « pdf_templates » pointée dessus : les tests ne
    // touchent pas aux modèles déposés dans l'instance de dev.
    Storage::fake('pdf_templates');
    view()->replaceNamespace('pdf_templates', Storage::disk('pdf_templates')->path(''));
    $this->reglages = app(SettingsStore::class);
});

function cz_fichier_devis(array $contenu): string
{
    $chemin = tempnam(sys_get_temp_dir(), 'devis');
    file_put_contents($chemin, json_encode($contenu));

    return $chemin;
}

function cz_preparer(int $societe, ?array $contenu = null): int
{
    return Artisan::call('charte:devis', ['--societe' => $societe] + ($contenu === null ? [] : ['--fichier' => cz_fichier_devis($contenu)]));
}

/** Un devis d'une ligne à 1 200,00 €, avec le modèle de l'agence. */
function cz_devis(int $societe, array $attributs = []): Estimate
{
    $euro = Currency::query()->where('code', 'EUR')->firstOrFail();
    $client = Customer::factory()->create(['company_id' => $societe, 'currency_id' => $euro->id, 'name' => 'Client <Exemple>']);
    $devis = Estimate::factory()->create($attributs + [
        'company_id' => $societe, 'customer_id' => $client->id, 'currency_id' => $euro->id,
        'template_name' => Documents::MODELE_DEVIS, 'estimate_number' => 'DEV-0001',
        'sub_total' => 120000, 'total' => 120000, 'tax' => 0, 'discount' => 0, 'discount_val' => 0,
        'tax_per_item' => 'NO', 'discount_per_item' => 'NO', 'notes' => null,
    ]);
    $devis->items()->delete();
    $devis->taxes()->delete();
    EstimateItem::factory()->create([
        'estimate_id' => $devis->id, 'company_id' => $societe, 'name' => 'Études d\'esquisse', 'description' => "Ligne 1\n<b>2</b>",
        'quantity' => 2, 'price' => 60000, 'total' => 120000, 'discount_val' => 0, 'discount' => 0, 'tax' => 0, 'unit_name' => null,
    ]);

    return $devis->fresh();
}

function cz_html(Estimate $devis): string
{
    $devis->getPDFData();

    return html_entity_decode(view(PdfTemplateUtils::resolveView('estimate', $devis->template_name, 'estimate1'))->render());
}

it('propose le modèle de l\'agence, numérote et date à la française', function () {
    expect(cz_preparer($this->societe))->toBe(0);

    expect(array_column(PdfTemplateUtils::getFormattedTemplates('estimate', ''), 'name'))->toContain(Documents::MODELE_DEVIS)
        ->and($this->reglages->getCompany($this->societe, 'estimate_number_format'))->toBe('{{SERIES:DEV}}{{DELIMITER:-}}{{SEQUENCE:4}}')
        ->and($this->reglages->getCompany($this->societe, 'carbon_date_format'))->toBe('d/m/Y')
        ->and($this->reglages->getCompany($this->societe, 'estimate_company_address_format'))->toContain('{COMPANY_ZIP_CODE} {COMPANY_CITY}')
        ->and($this->reglages->getCompany($this->societe, 'estimate_billing_address_format'))->toContain('{BILLING_ZIP_CODE} {BILLING_CITY}')
        ->and($this->proprietaire->getSettings(['default_estimate_template'])->get('default_estimate_template'))->toBe(Documents::MODELE_DEVIS);
});

it('garde ce que l\'agence a modifié et n\'ajoute rien deux fois', function () {
    $contenu = ['mentions' => ['mention_devis' => 'Réserve A'], 'prestations' => [['nom' => 'Esquisse', 'prix' => 600.5, 'unite' => 'vue']]];
    $this->reglages->putCompany($this->societe, 'estimate_number_format', '{{SERIES:MOI}}');
    cz_preparer($this->societe, $contenu);

    DB::table('items')->where('name', 'Esquisse')->update(['price' => 70000]);
    $this->reglages->putCompany($this->societe, Documents::cle('mention_devis'), '');
    cz_preparer($this->societe, $contenu);

    expect($this->reglages->getCompany($this->societe, 'estimate_number_format'))->toBe('{{SERIES:MOI}}')
        ->and(DB::table('items')->where('name', 'Esquisse')->pluck('price')->all())->toBe([70000])
        ->and(DB::table('units')->where('company_id', $this->societe)->where('name', 'vue')->count())->toBe(1)
        ->and(Documents::textes($this->societe)['mention_devis'])->toBe('')
        ->and(DB::table('user_settings')->where('key', 'default_estimate_template')->where('user_id', $this->proprietaire->id)->count())->toBe(1);
});

it('refuse un fichier faux sans rien changer', function (array $contenu) {
    expect(cz_preparer($this->societe, $contenu))->toBe(1)
        ->and(DB::table('items')->count())->toBe(0)
        ->and(Storage::disk('pdf_templates')->allFiles())->toBe([]);
})->with([
    'prix en texte' => [['prestations' => [['nom' => 'A', 'prix' => '600']]]],
    'prix négatif' => [['prestations' => [['nom' => 'A', 'prix' => -1]]]],
    'sans nom' => [['prestations' => [['prix' => 1]]]],
    'mention inconnue' => [['mentions' => ['autre' => 'x']]],
]);

it('imprime les lignes, le total hors taxes et la réserve, texte échappé', function () {
    cz_preparer($this->societe, ['mentions' => ['mention_devis' => 'Sous réserve <i>X</i>', 'identite' => 'SIRET 000']]);
    $html = cz_html(cz_devis($this->societe));

    expect($html)->toContain('DEV-0001')->toContain("1\u{00A0}200,00\u{00A0}€")->toContain('Études d\'esquisse')
        ->toContain('Total HT')->not->toContain('Total TTC')
        ->toContain('Sous réserve <i>X</i>')->toContain('SIRET 000')->toContain('Bon pour accord');

    $brut = view(PdfTemplateUtils::resolveView('estimate', Documents::MODELE_DEVIS))->render();
    expect($brut)->toContain('Sous réserve &lt;i&gt;')->toContain('&lt;b&gt;2&lt;/b&gt;')->not->toContain('<Exemple>');
});

it('affiche la mention de TVA sans taxe, le détail et le TTC avec taxe', function () {
    cz_preparer($this->societe, ['mentions' => ['mention_tva' => 'TVA non applicable']]);
    expect(cz_html(cz_devis($this->societe)))->toContain('TVA non applicable')->not->toContain('Total HT');

    $devis = cz_devis($this->societe, ['estimate_number' => 'DEV-0002', 'tax' => 24000, 'total' => 144000]);
    $devis->taxes()->create([
        'tax_type_id' => \App\Domains\Taxation\Models\TaxType::factory()->create(['company_id' => $this->societe])->id,
        'name' => 'TVA', 'percent' => 20, 'amount' => 24000, 'company_id' => $this->societe, 'calculation_type' => 'percentage',
    ]);
    expect(cz_html($devis->fresh()))->toContain('Total HT')->toContain('TVA (20 %)')->toContain('Total TTC')
        ->toContain("1\u{00A0}440,00\u{00A0}€")->not->toContain('TVA non applicable');
});

it('accorde l\'unité quand c\'est un mot', function (int|float $quantite, ?string $unite, string $attendu) {
    expect(str_replace("\u{00A0}", ' ', Documents::quantite($quantite, $unite)))->toBe($attendu);
})->with([[1, 'vue', '1 vue'], [2, 'vue', '2 vues'], [1.5, 'jour', '1,5 jour'], [3, 'mois', '3 mois'], [2, 'm²', '2 m²'], [10, null, '10']]);

it('produit un vrai PDF', function () {
    cz_preparer($this->societe);

    expect(cz_devis($this->societe)->getPDFData()->output())->toStartWith('%PDF-');
});

it('laisse l\'agence modifier les mentions, pas un membre sans droit', function () {
    cz_agir_en_tant_que($this->proprietaire, $this->societe);

    putJson('/api/v1/modules/charte/settings', ['mention_devis' => 'Nouvelle', 'mention_tva' => '', 'identite' => ''])->assertOk();
    getJson('/api/v1/modules/charte/settings')->assertOk()->assertJsonPath('values.mention_devis', 'Nouvelle');
    expect(Documents::textes($this->societe)['mention_devis'])->toBe('Nouvelle');

    cz_agir_en_tant_que(cz_membre_sans_permission($this->societe), $this->societe);
    getJson('/api/v1/modules/charte/settings')->assertForbidden();
});

it('rend le modèle du cœur à la désinstallation, devis existants compris', function () {
    cz_preparer($this->societe);
    $devis = cz_devis($this->societe);

    (new DataCleanup)->cleanup();
    view()->flushFinderCache();

    expect(Storage::disk('pdf_templates')->allFiles())->toBe([])
        ->and(PdfTemplateUtils::resolveView('estimate', $devis->template_name, 'estimate1'))->toBe('app.pdf.estimate.estimate1')
        ->and(DB::table('user_settings')->where('value', Documents::MODELE_DEVIS)->count())->toBe(0);
});
