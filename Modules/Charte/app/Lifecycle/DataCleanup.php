<?php

declare(strict_types=1);

namespace Modules\Charte\Lifecycle;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use InvoiceShelf\Modules\Contracts\DataCleanup as DataCleanupContract;
use InvoiceShelf\Modules\Contracts\Host\SettingsStore;
use Modules\Charte\Support\Charte;
use Modules\Charte\Support\Documents;

/**
 * Rend au portail et au back-office l'apparence du logiciel : réglages du thème, des
 * titres et du logo retirés, logo supprimé. Retire aussi le modèle de devis : ceux qui l'utilisaient
 * reprennent celui du cœur. Numéros, dates et prestations restent : ils sont à l'agence.
 */
final class DataCleanup implements DataCleanupContract
{
    public function cleanup(): void
    {
        $reglages = app(SettingsStore::class);

        foreach ([Charte::REGLAGE_THEME, Charte::REGLAGE_TITRE, Charte::REGLAGE_LOGO] as $cle) {
            $reglages->deleteCompanyForAll($cle);
        }

        foreach ([Charte::GESTION_THEME, Charte::GESTION_TITRE, Charte::GESTION_CARTE, Charte::GESTION_SOUS_TITRE, ...Charte::GESTION_LOGOS] as $cle) {
            $reglages->deleteGlobal($cle);
        }

        Storage::disk('public')->deleteDirectory(Charte::DOSSIER);

        Storage::disk('pdf_templates')->delete([
            'estimate/'.Documents::MODELE_DEVIS.'.blade.php',
            'estimate/'.Documents::MODELE_DEVIS.'.png',
        ]);
        DB::table('user_settings')
            ->where('key', 'default_estimate_template')
            ->where('value', Documents::MODELE_DEVIS)
            ->delete();
    }
}
