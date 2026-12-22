<?php

declare(strict_types=1);

namespace Modules\Charte\Support;

use InvoiceShelf\Modules\Contracts\Host\SettingsStore;

/**
 * Devis PDF à la charte : noms, textes réglables et mise en forme des montants.
 *
 * Le cœur ne propose que les modèles présents dans son dossier de stockage. Le fichier
 * qui y est déposé ne fait donc qu'inclure la vue du module : le modèle suit la version
 * de l'image, sans copie à rafraîchir, et retombe sur celui du cœur si le module est absent.
 */
final class Documents
{
    /** « estimate » dans le nom : le cœur en déduit celui de la facture (« invoice »). */
    public const MODELE_DEVIS = 'czarchitecture_estimate';

    public const RELAIS_DEVIS = "@includeFirst(['charte::pdf.devis', 'app.pdf.estimate.estimate1'])\n";

    /** Textes de la page de réglages du module, dans l'ordre d'affichage. */
    public const TEXTES = ['mention_devis', 'mention_tva', 'identite'];

    public static function cle(string $texte): string
    {
        return "module.charte.{$texte}";
    }

    /** @return array<string, string> */
    public static function textes(int $societe): array
    {
        $reglages = app(SettingsStore::class);
        $textes = [];

        foreach (self::TEXTES as $texte) {
            $textes[$texte] = trim((string) $reglages->getCompany($societe, self::cle($texte), ''));
        }

        return $textes;
    }

    /** Montant en centimes, à la française : « 1 200,00 € », espaces insécables. */
    public static function montant(int|float|string|null $centimes, string $symbole = '€'): string
    {
        return number_format(((float) $centimes) / 100, 2, ',', "\u{00A0}")."\u{00A0}".$symbole;
    }

    /** Quantité ou taux sans zéros inutiles : « 1 », « 2,5 ». */
    public static function nombre(int|float|string|null $valeur): string
    {
        $texte = number_format((float) $valeur, 2, ',', "\u{00A0}");

        return rtrim(rtrim($texte, '0'), ',');
    }

    /** Quantité et unité, accordée quand c'est un mot : « 2 vues », mais « 2 m² ». */
    public static function quantite(int|float|string|null $valeur, ?string $unite): string
    {
        $unite = trim((string) $unite);

        if ((float) $valeur >= 2 && preg_match('/^\p{L}{3,}(?<![sxz])$/u', $unite) === 1) {
            $unite .= 's';
        }

        return $unite === '' ? self::nombre($valeur) : self::nombre($valeur)."\u{00A0}".$unite;
    }

    /** Fond rayé du site (bandes diagonales), en SVG intégré : dompdf ne lit pas les dégradés répétés. */
    public static function rayures(int $largeur, int $hauteur, string $couleur = '#D9CCB9', int $pas = 9): string
    {
        $lignes = '';

        for ($y = 0; $y <= $hauteur + $largeur; $y += $pas) {
            $lignes .= 'M0 '.$y.'L'.$largeur.' '.($y - $largeur);
        }

        return 'data:image/svg+xml;base64,'.base64_encode(
            "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"{$largeur}\" height=\"{$hauteur}\" viewBox=\"0 0 {$largeur} {$hauteur}\">"
            ."<path d=\"{$lignes}\" stroke=\"{$couleur}\" stroke-width=\"1.6\" fill=\"none\"/></svg>"
        );
    }
}
