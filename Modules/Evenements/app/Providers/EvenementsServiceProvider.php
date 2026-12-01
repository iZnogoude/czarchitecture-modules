<?php

declare(strict_types=1);

namespace Modules\Evenements\Providers;

use Illuminate\Console\Scheduling\Schedule;
use InvoiceShelf\Modules\Support\ModuleServiceProvider;
use Modules\Evenements\Console\LivrerEvenements;
use Modules\Evenements\Services\Journal;
use Modules\Evenements\Services\Livreur;
use Throwable;

/**
 * Journal des événements des autres modules et leur envoi à n8n.
 */
class EvenementsServiceProvider extends ModuleServiceProvider
{
    protected string $name = 'Evenements';

    protected string $nameLower = 'evenements';

    public function register(): void
    {
        parent::register();

        $this->app->singleton(Journal::class);
    }

    public function boot(): void
    {
        parent::boot();

        $this->commands([LivrerEvenements::class]);

        // Filet de sécurité : chaque minute, ce qui n'a pas pu partir (n8n arrêté…).
        $this->callAfterResolving(Schedule::class, function (Schedule $planning): void {
            $planning->command('evenements:livrer')->everyMinute()->withoutOverlapping();
        });

        // Envoi immédiat, une fois la réponse partie : le visiteur n'attend pas n8n.
        $this->app->terminating(function (): void {
            if (! $this->app->make(Journal::class)->aEnvoyer()) {
                return;
            }

            try {
                $this->app->make(Livreur::class)->livrer();
            } catch (Throwable $exception) {
                report($exception);
            }
        });
    }
}
