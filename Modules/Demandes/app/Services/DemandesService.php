<?php

declare(strict_types=1);

namespace Modules\Demandes\Services;

use Carbon\CarbonImmutable;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Modules\Demandes\Models\Demande;

/**
 * Demandes du site : enregistrement, liste et lecture par l'architecte.
 */
final class DemandesService
{
    /**
     * @param  array{source: string, parcours?: string|null, reponses: array<string, mixed>, contact: array<string, string>}  $donnees
     */
    public function enregistrer(int $companyId, array $donnees): Demande
    {
        $questionnaire = $donnees['source'] === 'questionnaire';

        return Demande::query()->create([
            'company_id' => $companyId,
            'source' => $donnees['source'],
            'parcours' => $questionnaire ? ($donnees['parcours'] ?? null) : null,
            'reponses' => $questionnaire ? $donnees['reponses'] : ['projet' => $donnees['reponses']['projet']],
            'nom' => $donnees['contact']['nom'],
            'prenom' => $questionnaire ? ($donnees['contact']['prenom'] ?? null) : null,
            'email' => $donnees['contact']['email'],
            'telephone' => $donnees['contact']['telephone'],
            'consentement_le' => CarbonImmutable::now(),
        ]);
    }

    /** @return LengthAwarePaginator<int, Demande> */
    public function liste(int $companyId, int $parPage = 25): LengthAwarePaginator
    {
        return Demande::query()
            ->where('company_id', $companyId)
            ->orderByDesc('created_at')
            ->orderByDesc('id')
            ->paginate($parPage);
    }

    /** Ouvre une demande de la société ; la première ouverture la marque comme lue. */
    public function ouvrir(int $companyId, string $publicId): Demande
    {
        $demande = Demande::query()->where('company_id', $companyId)->where('public_id', $publicId)->firstOrFail();

        if ($demande->lue_le === null) {
            $demande->lue_le = CarbonImmutable::now();
            $demande->save();
        }

        return $demande;
    }
}
