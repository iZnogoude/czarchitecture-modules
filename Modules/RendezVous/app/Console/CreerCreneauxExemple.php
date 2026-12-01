<?php

declare(strict_types=1);

namespace Modules\RendezVous\Console;

use Carbon\CarbonImmutable;
use Illuminate\Console\Command;
use Modules\RendezVous\Exceptions\RefusRendezVous;
use Modules\RendezVous\Services\AgendaService;

/**
 * Développement et tests de bout en bout uniquement : ouvre des créneaux d'exemple
 * sur les jours ouvrés à venir. Refuse de tourner en production.
 */
final class CreerCreneauxExemple extends Command
{
    protected $signature = 'rendez-vous:exemple {--jours=14 : Nombre de jours couverts} {--societe= : Société (par défaut SITE_PUBLIC_COMPANY_ID)}';

    protected $description = "Ouvre des créneaux d'exemple (dev et tests uniquement)";

    public function handle(AgendaService $agenda): int
    {
        if ($this->laravel->environment('production')) {
            $this->components->error('Commande réservée au développement.');

            return self::FAILURE;
        }

        $societe = (int) ($this->option('societe') ?: config('rendezvous.societe'));
        $heures = [['09:00', ['telephone', 'visio']], ['10:30', ['telephone', 'visio']], ['14:00', ['telephone', 'visio', 'presentiel']], ['15:30', ['telephone', 'visio', 'presentiel']]];
        $crees = 0;

        $jour = CarbonImmutable::now($agenda->fuseau())->addDay()->startOfDay();
        for ($i = 0; $i < (int) $this->option('jours'); $i++, $jour = $jour->addDay()) {
            if ($jour->isWeekend()) {
                continue;
            }

            foreach ($heures as [$heure, $types]) {
                try {
                    $agenda->creerCreneau($societe, $jour->format('Y-m-d').'T'.$heure, 60, $types);
                    $crees++;
                } catch (RefusRendezVous) {
                    // Déjà ouvert : on passe.
                }
            }
        }

        $this->components->info("{$crees} créneaux ouverts pour la société {$societe}.");

        return self::SUCCESS;
    }
}
