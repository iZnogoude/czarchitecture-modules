<?php

declare(strict_types=1);

namespace Modules\Demandes\Services;

use InvalidArgumentException;
use Modules\Demandes\Models\Demande;
use Modules\Demandes\Models\Questionnaire;

/**
 * Définition du questionnaire (importée du contenu du site) et lecture des réponses :
 * chaque identifiant de question et d'option redevient le libellé que le visiteur a vu.
 */
final class QuestionnaireService
{
    /**
     * Importe les questions depuis le contenu du site (`site.json`) :
     * `pageContact.decouverte.questions`. Rend le nombre de questions importées.
     */
    public function importer(int $companyId, string $contenuJson): int
    {
        $contenu = json_decode($contenuJson, true);
        $questions = is_array($contenu) ? ($contenu['pageContact']['decouverte']['questions'] ?? null) : null;

        if (! is_array($questions) || $questions === [] || ! array_is_list($questions)) {
            throw new InvalidArgumentException('Questions introuvables : pageContact.decouverte.questions attendu.');
        }

        foreach ($questions as $question) {
            if (! is_array($question) || ! is_string($question['id'] ?? null) || ! is_string($question['type'] ?? null)) {
                throw new InvalidArgumentException('Chaque question doit avoir un id et un type.');
            }
        }

        $gardees = array_map(fn (array $q): array => array_filter([
            'id' => $q['id'],
            'type' => $q['type'],
            'question' => $q['question'] ?? $q['id'],
            'parcours' => $q['parcours'] ?? null,
            'inconnu' => $q['inconnu'] ?? null,
            'options' => array_map(fn (array $o): array => ['v' => (string) $o['v'], 'libelle' => (string) ($o['libelle'] ?? $o['v'])], $q['options'] ?? []),
            'champs' => array_map(fn (array $c): array => ['id' => (string) $c['id'], 'libelle' => (string) ($c['libelle'] ?? $c['id'])], $q['champs'] ?? []),
        ], fn ($valeur): bool => $valeur !== null && $valeur !== []), $questions);

        Questionnaire::query()->updateOrCreate(['company_id' => $companyId], ['questions' => $gardees]);

        return count($gardees);
    }

    /**
     * Réponses d'une demande, dans l'ordre du questionnaire, sous forme lisible.
     * Rien n'est perdu : une réponse sans question connue est montrée telle quelle.
     *
     * @return list<array{question: string, reponse: string}>
     */
    public function lisible(Demande $demande): array
    {
        $reponses = $demande->reponses;

        if ($demande->source === 'message') {
            return [['question' => 'Projet', 'reponse' => (string) ($reponses['projet'] ?? '')]];
        }

        $questions = Questionnaire::query()->where('company_id', $demande->company_id)->value('questions');
        $questions = is_string($questions) ? json_decode($questions, true) : ($questions ?? []);

        $lignes = [];
        $traitees = [];

        foreach ($questions as $question) {
            $parcours = $question['parcours'] ?? null;
            if ($question['type'] === 'coordonnees' || ($parcours !== null && $parcours !== $demande->parcours)) {
                continue;
            }

            if ($question['type'] === 'champs') {
                foreach ($question['champs'] ?? [] as $champ) {
                    $traitees[] = $champ['id'];
                    $valeur = trim((string) ($reponses[$champ['id']] ?? ''));
                    if ($valeur !== '') {
                        $lignes[] = ['question' => $question['question'].' — '.$champ['libelle'], 'reponse' => $valeur];
                    }
                }

                continue;
            }

            if (! array_key_exists($question['id'], $reponses) || in_array($question['id'], $traitees, true)) {
                continue;
            }

            $traitees[] = $question['id'];
            $texte = $this->texte($question, $reponses[$question['id']]);
            if ($texte !== '') {
                $lignes[] = ['question' => $question['question'], 'reponse' => $texte];
            }
        }

        foreach ($reponses as $cle => $valeur) {
            if (! in_array($cle, $traitees, true)) {
                $lignes[] = ['question' => (string) $cle, 'reponse' => $this->brut($valeur)];
            }
        }

        return $lignes;
    }

    /** @param  array<string, mixed>  $question */
    private function texte(array $question, mixed $valeur): string
    {
        $libelles = array_column($question['options'] ?? [], 'libelle', 'v');
        $libelle = fn (mixed $v): string => $libelles[(string) $v] ?? (string) $v;

        return match (true) {
            $valeur === null || $valeur === '' || $valeur === [] => '',
            $question['type'] === 'budget' && is_array($valeur) && isset($valeur['exact']) => number_format((float) $valeur['exact'], 0, ',', "\u{202F}")."\u{202F}€",
            $question['type'] === 'surface' && $valeur === 'inconnu' => (string) ($question['inconnu'] ?? 'Inconnue'),
            $question['type'] === 'surface' && is_numeric($valeur) => number_format((float) $valeur, 0, ',', "\u{202F}")."\u{202F}m²",
            is_array($valeur) && array_is_list($valeur) => implode(', ', array_map($libelle, $valeur)),
            is_scalar($valeur) => $libelle($valeur),
            default => $this->brut($valeur),
        };
    }

    private function brut(mixed $valeur): string
    {
        return is_scalar($valeur) || $valeur === null ? (string) $valeur : (string) json_encode($valeur, JSON_UNESCAPED_UNICODE);
    }
}
