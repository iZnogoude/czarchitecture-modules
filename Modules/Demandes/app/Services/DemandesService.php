<?php

declare(strict_types=1);

namespace Modules\Demandes\Services;

use Carbon\CarbonImmutable;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;
use Modules\Demandes\Models\Demande;
use Modules\Evenements\Services\Journal;

/**
 * Demandes du site : enregistrement, liste et lecture par l'architecte.
 */
final class DemandesService
{
    public function __construct(
        private readonly Journal $journal,
        private readonly QuestionnaireService $questionnaire,
    ) {}

    /**
     * @param  array{source: string, parcours?: string|null, reponses: array<string, mixed>, contact: array<string, string>}  $donnees
     */
    public function enregistrer(int $companyId, array $donnees): Demande
    {
        $questionnaire = $donnees['source'] === 'questionnaire';

        // La demande et son événement (récapitulatif au visiteur, notification à
        // l'agence) sont enregistrés ensemble.
        return DB::transaction(function () use ($companyId, $donnees, $questionnaire): Demande {
            $demande = Demande::query()->create([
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

            $this->journal->noter($companyId, 'demande.recue', $this->evenement($demande));

            return $demande;
        });
    }

    /**
     * Données de l'événement `demande.recue` : tout ce qu'il faut à n8n pour le
     * récapitulatif et la notification, réponses déjà lisibles.
     *
     * @return array<string, mixed>
     */
    private function evenement(Demande $demande): array
    {
        $fuseau = (string) config('demandes.fuseau');
        $recue = $demande->created_at->toImmutable()->setTimezone($fuseau)->locale('fr');

        return [
            'agence' => [
                'nom' => (string) (DB::table('companies')->where('id', $demande->company_id)->value('name') ?? ''),
                'email' => config('demandes.agence_email') ?: null,
            ],
            'demande' => [
                'id' => $demande->public_id,
                'source' => $demande->source,
                'source_libelle' => $demande->source === 'questionnaire' ? 'Questionnaire de découverte' : 'Message court',
                'parcours' => $demande->parcours,
                'recue_le' => $recue->toIso8601String(),
                'recue_texte' => $recue->isoFormat('dddd D MMMM YYYY [à] H [h] mm'),
                'contact' => [
                    'nom' => $demande->nom,
                    'prenom' => $demande->prenom,
                    'email' => $demande->email,
                    'telephone' => $demande->telephone,
                ],
                'reponses' => $this->questionnaire->lisible($demande),
            ],
            'url_backoffice' => rtrim((string) config('app.url'), '/').'/admin/modules/demandes/liste',
        ];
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
