<?php

declare(strict_types=1);

namespace Modules\Evenements\Console;

use Illuminate\Console\Command;
use Modules\Evenements\Services\Livreur;

/**
 * Envoie à n8n les événements en attente (lancée chaque minute par le planificateur).
 */
final class LivrerEvenements extends Command
{
    protected $signature = 'evenements:livrer';

    protected $description = 'Envoie à n8n les événements en attente';

    public function handle(Livreur $livreur): int
    {
        ['livres' => $livres, 'echecs' => $echecs] = $livreur->livrer();

        $this->components->info("{$livres} événement(s) livré(s), {$echecs} en échec.");

        return self::SUCCESS;
    }
}
