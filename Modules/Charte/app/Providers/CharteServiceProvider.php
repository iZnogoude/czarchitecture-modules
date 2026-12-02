<?php

declare(strict_types=1);

namespace Modules\Charte\Providers;

use InvoiceShelf\Modules\Registry;
use InvoiceShelf\Modules\Support\ModuleServiceProvider;
use Modules\Charte\Console\AppliquerCharte;

/**
 * Habillage du portail client : une feuille de style et un script chargés sur toutes
 * les pages, qui n'agissent que sous la classe .theme-czarchitecture (posée par le
 * cœur sur le portail seulement). Ni menu, ni table, ni permission.
 */
class CharteServiceProvider extends ModuleServiceProvider
{
    protected string $name = 'Charte';

    protected string $nameLower = 'charte';

    public function boot(): void
    {
        parent::boot();

        $chemin = module_path($this->name);

        Registry::registerScript('charte', $chemin.'/dist/init.js');
        Registry::registerStyle('charte', $chemin.'/dist/style.css');

        if ($this->app->runningInConsole()) {
            $this->commands([AppliquerCharte::class]);
        }
    }
}
