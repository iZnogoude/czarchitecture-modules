<?php

declare(strict_types=1);

namespace Modules\Charte\Lifecycle;

use Illuminate\Support\Facades\Storage;
use InvoiceShelf\Modules\Contracts\DataCleanup as DataCleanupContract;
use InvoiceShelf\Modules\Contracts\Host\SettingsStore;
use Modules\Charte\Support\Charte;

/**
 * Rend au portail l'apparence du logiciel : réglages du thème, du titre et du logo
 * retirés, logo supprimé.
 */
final class DataCleanup implements DataCleanupContract
{
    public function cleanup(): void
    {
        $reglages = app(SettingsStore::class);

        foreach ([Charte::REGLAGE_THEME, Charte::REGLAGE_TITRE, Charte::REGLAGE_LOGO] as $cle) {
            $reglages->deleteCompanyForAll($cle);
        }

        Storage::disk('public')->deleteDirectory(Charte::DOSSIER);
    }
}
