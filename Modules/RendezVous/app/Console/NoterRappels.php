<?php

declare(strict_types=1);

namespace Modules\RendezVous\Console;

use Illuminate\Console\Command;
use Modules\RendezVous\Services\AgendaService;

/**
 * Note les rappels dus avant les rendez-vous (lancée par le planificateur). Sans délai
 * réglé (RDV_RAPPEL_HEURES), elle ne fait rien.
 */
final class NoterRappels extends Command
{
    protected $signature = 'rendez-vous:rappels';

    protected $description = 'Note les rappels dus avant les rendez-vous';

    public function handle(AgendaService $agenda): int
    {
        if (config('rendezvous.rappel_heures') === null) {
            $this->components->info('Rappels désactivés : RDV_RAPPEL_HEURES n\'est pas réglé.');

            return self::SUCCESS;
        }

        $this->components->info($agenda->noterRappels().' rappel(s) noté(s).');

        return self::SUCCESS;
    }
}
