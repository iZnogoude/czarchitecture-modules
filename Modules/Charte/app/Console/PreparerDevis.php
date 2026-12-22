<?php

declare(strict_types=1);

namespace Modules\Charte\Console;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use InvoiceShelf\Modules\Contracts\Host\SettingsStore;
use Modules\Charte\Support\Documents;

/**
 * Prépare les devis : modèle PDF, numéros et dates à la française et, si un fichier est
 * fourni, mentions et prestations de l'agence (données privées, hors de ce dépôt).
 * Relançable : ne change qu'un réglage resté à sa valeur d'origine, n'ajoute que les
 * prestations absentes. Ce que l'agence a modifié dans l'interface est gardé.
 *
 *   php artisan charte:devis --fichier=/chemin/devis.json
 *   php artisan charte:devis --fichier=- < devis.json        (entrée standard)
 */
final class PreparerDevis extends Command
{
    protected $signature = 'charte:devis
        {--fichier= : Mentions et prestations en JSON (« - » : entrée standard)}
        {--societe= : Société (par défaut SITE_PUBLIC_COMPANY_ID)}';

    protected $description = 'Prépare les devis de l\'agence : modèle PDF, numéros, mentions, prestations';

    /** Réglage du cœur => [valeur d'origine, valeur de l'agence]. */
    private const REGLAGES = [
        'estimate_number_format' => ['{{SERIES:EST}}{{DELIMITER:-}}{{SEQUENCE:6}}', '{{SERIES:DEV}}{{DELIMITER:-}}{{SEQUENCE:4}}'],
        'carbon_date_format' => ['Y/m/d', 'd/m/Y'],
        'moment_date_format' => ['YYYY/MM/DD', 'DD/MM/YYYY'],
        'estimate_company_address_format' => [
            '<h3><strong>{COMPANY_NAME}</strong></h3><p>{COMPANY_ADDRESS_STREET_1}</p><p>{COMPANY_ADDRESS_STREET_2}</p><p>{COMPANY_CITY} {COMPANY_STATE}</p><p>{COMPANY_COUNTRY}  {COMPANY_ZIP_CODE}</p><p>{COMPANY_PHONE}</p>',
            '<h3>{COMPANY_NAME}</h3><p>{COMPANY_ADDRESS_STREET_1}</p><p>{COMPANY_ADDRESS_STREET_2}</p><p>{COMPANY_ZIP_CODE} {COMPANY_CITY}</p><p>{COMPANY_PHONE}</p>',
        ],
        'estimate_billing_address_format' => [
            '<h3>{BILLING_ADDRESS_NAME}</h3><p>{BILLING_ADDRESS_STREET_1}</p><p>{BILLING_ADDRESS_STREET_2}</p><p>{BILLING_CITY}  {BILLING_STATE}</p><p>{BILLING_COUNTRY}  {BILLING_ZIP_CODE}</p><p>{BILLING_PHONE}</p>',
            '<h3>{BILLING_ADDRESS_NAME}</h3><p>{BILLING_ADDRESS_STREET_1}</p><p>{BILLING_ADDRESS_STREET_2}</p><p>{BILLING_ZIP_CODE} {BILLING_CITY}</p><p>{BILLING_PHONE}</p>',
        ],
    ];

    public function handle(SettingsStore $reglages): int
    {
        $societe = (int) ($this->option('societe') ?: config('charte.societe'));

        if (! DB::table('companies')->where('id', $societe)->exists()) {
            $this->components->error("Société introuvable : {$societe}");

            return self::FAILURE;
        }

        $donnees = ['mentions' => [], 'prestations' => []];

        if ($this->option('fichier') !== null) {
            $donnees = $this->lire((string) $this->option('fichier'));

            if ($donnees === null) {
                return self::FAILURE;
            }
        }

        $disque = Storage::disk('pdf_templates');
        $disque->put('estimate/'.Documents::MODELE_DEVIS.'.blade.php', Documents::RELAIS_DEVIS);
        $disque->put('estimate/'.Documents::MODELE_DEVIS.'.png', (string) file_get_contents(module_path('Charte', 'resources/images/devis.png')));

        DB::transaction(function () use ($reglages, $societe, $donnees): void {
            foreach (self::REGLAGES as $cle => [$origine, $valeur]) {
                $actuel = $reglages->getCompany($societe, $cle);

                if ($actuel === null || $actuel === $origine) {
                    $reglages->putCompany($societe, $cle, $valeur);
                } elseif ($actuel !== $valeur) {
                    $this->components->twoColumnDetail("Réglage gardé (déjà modifié) : {$cle}");
                }
            }

            foreach ($donnees['mentions'] as $texte => $valeur) {
                if ($reglages->getCompany($societe, Documents::cle($texte)) === null) {
                    $reglages->putCompany($societe, Documents::cle($texte), $valeur);
                }
            }

            $this->components->twoColumnDetail('Modèle par défaut posé pour', $this->modeleParDefaut($societe).' compte(s)');
            $this->components->twoColumnDetail('Prestations ajoutées', (string) $this->prestations($societe, $reglages, $donnees['prestations']));
        });

        $this->components->info("Devis prêts pour la société {$societe}.");

        return self::SUCCESS;
    }

    /** Le cœur retient le modèle par compte : posé seulement là où aucun n'a été choisi. */
    private function modeleParDefaut(int $societe): int
    {
        $comptes = DB::table('user_company')->where('company_id', $societe)->pluck('user_id');
        $servis = DB::table('user_settings')->where('key', 'default_estimate_template')->whereIn('user_id', $comptes)->pluck('user_id');
        $restants = $comptes->diff($servis)->unique();

        foreach ($restants as $compte) {
            DB::table('user_settings')->insert([
                'key' => 'default_estimate_template', 'value' => Documents::MODELE_DEVIS, 'user_id' => $compte,
                'created_at' => now(), 'updated_at' => now(),
            ]);
        }

        return $restants->count();
    }

    /** @param list<array{nom: string, prix: int|float, unite?: string, description?: string}> $prestations */
    private function prestations(int $societe, SettingsStore $reglages, array $prestations): int
    {
        $ajoutees = 0;

        foreach ($prestations as $prestation) {
            if (DB::table('items')->where('company_id', $societe)->where('name', $prestation['nom'])->exists()) {
                continue;
            }

            DB::table('items')->insert([
                'name' => $prestation['nom'],
                'description' => $prestation['description'] ?? null,
                'price' => (int) round($prestation['prix'] * 100),
                'company_id' => $societe,
                'unit_id' => isset($prestation['unite']) ? $this->unite($societe, $prestation['unite']) : null,
                'currency_id' => (int) $reglages->getCompany($societe, 'currency'),
                'tax_per_item' => false,
                'created_at' => now(), 'updated_at' => now(),
            ]);
            $ajoutees++;
        }

        return $ajoutees;
    }

    private function unite(int $societe, string $nom): int
    {
        $id = DB::table('units')->where('company_id', $societe)->where('name', $nom)->value('id');

        return (int) ($id ?? DB::table('units')->insertGetId([
            'name' => $nom, 'company_id' => $societe, 'created_at' => now(), 'updated_at' => now(),
        ]));
    }

    /** @return array{mentions: array<string, string>, prestations: list<array<string, mixed>>}|null */
    private function lire(string $source): ?array
    {
        $contenu = $source === '-'
            ? stream_get_contents(STDIN)
            : (is_file($source) && is_readable($source) ? file_get_contents($source) : false);

        $lu = is_string($contenu) ? json_decode($contenu, true) : null;

        if (! is_array($lu)) {
            $this->components->error("Fichier illisible ou JSON invalide : {$source}");

            return null;
        }

        $mentions = $lu['mentions'] ?? [];
        $prestations = $lu['prestations'] ?? [];
        $inconnues = array_diff(array_keys($mentions), Documents::TEXTES);

        if ($inconnues !== []) {
            $this->components->error('Mention inconnue : '.implode(', ', $inconnues));

            return null;
        }

        foreach ($mentions as $cle => $valeur) {
            if (! is_string($valeur)) {
                $this->components->error("Mention « {$cle} » : texte attendu.");

                return null;
            }
        }

        foreach ($prestations as $rang => $prestation) {
            $prix = $prestation['prix'] ?? null;

            if (! is_string($prestation['nom'] ?? null) || trim($prestation['nom']) === '' || ! (is_int($prix) || is_float($prix)) || $prix < 0) {
                $this->components->error('Prestation n° '.($rang + 1).' : nom et prix (en euros, 0 si à définir) attendus.');

                return null;
            }
        }

        return ['mentions' => $mentions, 'prestations' => array_values($prestations)];
    }
}
