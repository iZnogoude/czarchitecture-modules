<?php

declare(strict_types=1);

namespace Modules\Evenements\Services;

use Carbon\CarbonImmutable;
use Modules\Evenements\Models\Evenement;

/**
 * Porte d'entrée des autres modules : noter un événement. À appeler dans la
 * transaction de l'action, pour que l'action et son événement existent ensemble.
 */
final class Journal
{
    /** Un événement a été noté pendant cette requête : l'envoyer dès la réponse partie. */
    private bool $aEnvoyer = false;

    /** @param  array<string, mixed>  $donnees */
    public function noter(int $companyId, string $type, array $donnees): Evenement
    {
        $this->aEnvoyer = true;

        return Evenement::query()->create([
            'company_id' => $companyId,
            'type' => $type,
            'donnees' => $donnees,
            'prochain_essai' => CarbonImmutable::now(),
        ]);
    }

    public function aEnvoyer(): bool
    {
        return $this->aEnvoyer;
    }
}
