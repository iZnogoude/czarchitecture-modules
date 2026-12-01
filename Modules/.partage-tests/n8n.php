<?php

/*
 * Faux n8n des tests : le webhook est intercepté (Http::fake), chaque envoi est relu et
 * sa signature vérifiée comme le ferait n8n. Aucun test ne joint le vrai n8n.
 */

use Illuminate\Http\Client\Request;
use Illuminate\Support\Facades\Http;

if (! function_exists('cz_brancher_n8n')) {
    define('CZ_N8N_URL', 'https://n8n.test/webhook/cz-evenements');
    define('CZ_N8N_SECRET', 'secret-de-test');

    /** Branche le faux n8n ; `$reponses` : statuts successifs de ses réponses. */
    function cz_brancher_n8n(int ...$reponses): void
    {
        config(['evenements.webhook_url' => CZ_N8N_URL, 'evenements.secret' => CZ_N8N_SECRET]);

        $suite = Http::sequence();
        foreach ($reponses ?: [200] as $statut) {
            $suite->push(['ok' => $statut < 300], $statut);
        }
        $suite->whenEmpty(Http::response(['ok' => true], 200));

        Http::fake([CZ_N8N_URL => $suite]);
    }

    /**
     * Envois reçus par le faux n8n (tentatives comprises), dans l'ordre, signature
     * vérifiée. Filtrés par type d'événement si demandé.
     *
     * @return list<array<string, mixed>>
     */
    function cz_envois_n8n(?string $type = null): array
    {
        $envois = [];
        foreach (Http::recorded(fn (Request $requete): bool => $requete->url() === CZ_N8N_URL) as [$requete]) {
            preg_match('/^t=(\d+),v1=([0-9a-f]{64})$/', $requete->header('X-CZ-Signature')[0] ?? '', $morceaux);
            expect($morceaux)->not->toBeEmpty('Envoi sans signature');
            expect(hash_equals(hash_hmac('sha256', $morceaux[1].'.'.$requete->body(), CZ_N8N_SECRET), $morceaux[2]))
                ->toBeTrue('Signature invalide');

            $corps = json_decode($requete->body(), true, flags: JSON_THROW_ON_ERROR);
            expect($requete->header('X-CZ-Evenement')[0] ?? null)->toBe($corps['id']);

            if ($type === null || $corps['type'] === $type) {
                $envois[] = $corps;
            }
        }

        return $envois;
    }

    /** Déplie un fichier iCalendar (RFC 5545) en lignes logiques. */
    function cz_lignes_ics(string $ics): array
    {
        return explode("\r\n", rtrim(str_replace("\r\n ", '', $ics), "\r\n"));
    }
}
