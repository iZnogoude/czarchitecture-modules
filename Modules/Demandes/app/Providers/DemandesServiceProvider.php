<?php

declare(strict_types=1);

namespace Modules\Demandes\Providers;

use InvoiceShelf\Modules\Registry;
use InvoiceShelf\Modules\Support\ModuleServiceProvider;
use Modules\Demandes\Console\ImporterQuestionnaire;

/**
 * Demandes envoyées depuis le site public.
 */
class DemandesServiceProvider extends ModuleServiceProvider
{
    protected string $name = 'Demandes';

    protected string $nameLower = 'demandes';

    public function boot(): void
    {
        parent::boot();

        $chemin = module_path($this->name);

        Registry::registerAbility('demandes', [
            'ability' => 'voir-demandes',
            'name' => 'Lire les demandes reçues du site',
        ]);

        Registry::registerMenu('demandes', [
            'title' => 'demandes::menu.titre',
            'link' => '/admin/modules/demandes/liste',
            'icon' => 'InboxIcon',
            'group' => 'main',
            'priority' => 26,
        ]);

        Registry::registerScript('demandes', $chemin.'/dist/init.js');
        Registry::registerStyle('demandes', $chemin.'/dist/style.css');

        $this->loadRoutesFrom($chemin.'/routes/api.php');

        if ($this->app->runningInConsole()) {
            $this->commands([ImporterQuestionnaire::class]);
        }
    }
}
