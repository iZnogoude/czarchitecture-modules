<?php

declare(strict_types=1);

namespace Modules\Evenements\Services;

use Carbon\CarbonImmutable;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Modules\Evenements\Models\Evenement;

/**
 * Envoi des événements en attente au webhook n8n, signés, avec nouvelles tentatives.
 *
 * Signature : en-tête `X-CZ-Signature: t=<horodatage unix>,v1=<hex>` où
 * hex = HMAC-SHA256(secret, "<horodatage>.<corps brut>"). n8n recalcule et refuse
 * une signature fausse ou trop ancienne.
 */
final class Livreur
{
    /** @return array{livres: int, echecs: int} */
    public function livrer(?int $limite = null): array
    {
        $url = (string) config('evenements.webhook_url');
        $secret = (string) config('evenements.secret');
        $bilan = ['livres' => 0, 'echecs' => 0];

        if ($url === '') {
            return $bilan;
        }

        if ($secret === '') {
            Log::error('Événements non envoyés : N8N_WEBHOOK_SECRET manquant (jamais d\'envoi non signé).');

            return $bilan;
        }

        // Verrou par ligne, sans attendre les lignes déjà prises : deux passages
        // simultanés (fin de requête et planificateur) n'envoient jamais deux fois.
        DB::transaction(function () use ($url, $secret, $limite, &$bilan): void {
            $evenements = Evenement::query()
                ->whereNull('livre_le')
                ->where('prochain_essai', '<=', CarbonImmutable::now())
                ->orderBy('id')
                ->limit($limite ?? (int) config('evenements.lot'))
                ->lock('for update skip locked')
                ->get();

            foreach ($evenements as $evenement) {
                $erreur = $this->envoyer($evenement, $url, $secret);
                $erreur === null ? $this->reussite($evenement) : $this->echec($evenement, $erreur);
                $bilan[$erreur === null ? 'livres' : 'echecs']++;
            }
        });

        return $bilan;
    }

    /** Corps envoyé à n8n. */
    public function corps(Evenement $evenement): string
    {
        return (string) json_encode([
            'id' => $evenement->public_id,
            'type' => $evenement->type,
            'cree_le' => $evenement->created_at->toImmutable()->utc()->toIso8601String(),
            'donnees' => $evenement->donnees,
        ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
    }

    public static function signature(string $secret, int $horodatage, string $corps): string
    {
        return 't='.$horodatage.',v1='.hash_hmac('sha256', $horodatage.'.'.$corps, $secret);
    }

    private function envoyer(Evenement $evenement, string $url, string $secret): ?string
    {
        $corps = $this->corps($evenement);

        try {
            $reponse = Http::timeout((int) config('evenements.delai_reponse'))
                ->withHeaders([
                    'X-CZ-Signature' => self::signature($secret, CarbonImmutable::now()->getTimestamp(), $corps),
                    'X-CZ-Evenement' => $evenement->public_id,
                ])
                ->withBody($corps, 'application/json')
                ->post($url);
        } catch (ConnectionException $exception) {
            return 'Connexion impossible : '.$exception->getMessage();
        }

        return $reponse->successful() ? null : 'Réponse HTTP '.$reponse->status();
    }

    private function reussite(Evenement $evenement): void
    {
        $evenement->livre_le = CarbonImmutable::now();
        $evenement->tentatives++;
        $evenement->derniere_erreur = null;
        $evenement->save();
    }

    private function echec(Evenement $evenement, string $erreur): void
    {
        $evenement->tentatives++;
        $attente = min(2 ** ($evenement->tentatives - 1), (int) config('evenements.attente_max_minutes'));
        $evenement->prochain_essai = CarbonImmutable::now()->addMinutes($attente);
        $evenement->derniere_erreur = mb_substr($erreur, 0, 1000);
        $evenement->save();

        Log::warning("Événement {$evenement->public_id} non livré ({$erreur}), nouvel essai dans {$attente} min.");
    }
}
