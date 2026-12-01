<?php

declare(strict_types=1);

namespace Modules\RendezVous\Providers;

use Illuminate\Console\Scheduling\Schedule;
use InvoiceShelf\Modules\Registry;
use InvoiceShelf\Modules\Support\ModuleServiceProvider;
use Modules\RendezVous\Console\CreerCreneauxExemple;
use Modules\RendezVous\Console\NoterRappels;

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
            $this->commands([CreerCreneauxExemple::class, NoterRappels::class]);
        }

        $this->callAfterResolving(Schedule::class, function (Schedule $planning): void {
            $planning->command('rendez-vous:rappels')->everyFiveMinutes()->withoutOverlapping();
        });
    }
}
