<?php

declare(strict_types=1);

namespace Modules\Aide\Providers;

use InvoiceShelf\Modules\Registry;
use InvoiceShelf\Modules\Support\ModuleServiceProvider;

/**
 * Guide d'utilisation, ouvert à tout membre connecté : ni permission ni table.
 */
class AideServiceProvider extends ModuleServiceProvider
{
    protected string $name = 'Aide';

    protected string $nameLower = 'aide';

    public function boot(): void
    {
        parent::boot();

        $chemin = module_path($this->name);

        // Groupe à part, sans intitulé : le cœur place les groupes des modules après
        // les siens, l'entrée tombe donc en bas du menu.
        Registry::registerMenu('aide', [
            'title' => 'aide::menu.titre',
            'link' => '/admin/modules/aide/guide',
            'icon' => 'LifebuoyIcon',
            'group' => 'aide',
            'group_label' => '',
            'priority' => 100,
        ]);

        Registry::registerScript('aide', $chemin.'/dist/init.js');
        Registry::registerStyle('aide', $chemin.'/dist/style.css');

        $this->loadRoutesFrom($chemin.'/routes/api.php');
    }
}
