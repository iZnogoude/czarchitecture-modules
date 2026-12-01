<?php

declare(strict_types=1);

namespace Modules\Demandes\Console;

use Illuminate\Console\Command;
use InvalidArgumentException;
use Modules\Demandes\Services\QuestionnaireService;

/**
 * Importe la définition du questionnaire depuis le contenu du site (`site.json`),
 * pour afficher les réponses avec leurs libellés. À relancer quand le questionnaire
 * du site change.
 */
final class ImporterQuestionnaire extends Command
{
    protected $signature = 'demandes:importer-questionnaire {fichier : Chemin du site.json} {--societe= : Société (par défaut SITE_PUBLIC_COMPANY_ID)}';

    protected $description = 'Importe le questionnaire de découverte depuis le contenu du site';

    public function handle(QuestionnaireService $questionnaire): int
    {
        $fichier = (string) $this->argument('fichier');

        if (! is_file($fichier) || ! is_readable($fichier)) {
            $this->components->error("Fichier illisible : {$fichier}");

            return self::FAILURE;
        }

        $societe = (int) ($this->option('societe') ?: config('demandes.societe'));

        try {
            $nombre = $questionnaire->importer($societe, (string) file_get_contents($fichier));
        } catch (InvalidArgumentException $exception) {
            $this->components->error($exception->getMessage());

            return self::FAILURE;
        }

        $this->components->info("{$nombre} questions importées pour la société {$societe}.");

        return self::SUCCESS;
    }
}
