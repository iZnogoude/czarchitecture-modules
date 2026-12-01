<?php

declare(strict_types=1);

namespace Modules\RendezVous\Providers;

use InvoiceShelf\Modules\Registry;
use InvoiceShelf\Modules\Support\ModuleServiceProvider;
use Modules\RendezVous\Console\CreerCreneauxExemple;

/**
 * Créneaux de rendez-vous et réservations depuis le site public.
 */
class RendezVousServiceProvider extends ModuleServiceProvider
{
    protected string $name = 'RendezVous';

    protected string $nameLower = 'rendezvous';

    public function boot(): void
    {
        parent::boot();

        $chemin = module_path($this->name);

        Registry::registerAbility('rendez-vous', [
            'ability' => 'gerer-creneaux',
            'name' => 'Gérer les créneaux et voir les rendez-vous',
        ]);

        Registry::registerMenu('rendez-vous', [
            'title' => 'rendezvous::menu.titre',
            'link' => '/admin/modules/rendez-vous/creneaux',
            'icon' => 'CalendarDaysIcon',
            'group' => 'main',
            'priority' => 25,
        ]);

        Registry::registerScript('rendez-vous', $chemin.'/dist/init.js');
        Registry::registerStyle('rendez-vous', $chemin.'/dist/style.css');

        $this->loadRoutesFrom($chemin.'/routes/api.php');

        if ($this->app->runningInConsole()) {
            $this->commands([CreerCreneauxExemple::class]);
        }
    }
}
