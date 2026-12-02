<?php

declare(strict_types=1);

namespace Modules\Charte\Support;

use DOMDocument;
use DOMElement;

/**
 * Contrôle d'un logo avant de le publier sur le portail, servi sans connexion : PNG,
 * ou SVG statique (ni script, ni gestionnaire d'événement, ni ressource extérieure).
 */
final class Logo
{
    public const TAILLE_MAX = 1_048_576;

    private const ELEMENTS_INTERDITS = ['script', 'foreignobject', 'iframe', 'embed', 'object', 'image', 'audio', 'video', 'style', 'animate', 'set'];

    /**
     * Rend l'extension du fichier publié (svg ou png).
     *
     * @throws LogoRefuse
     */
    public static function verifier(string $contenu): string
    {
        if ($contenu === '') {
            throw new LogoRefuse('Logo vide.');
        }

        if (strlen($contenu) > self::TAILLE_MAX) {
            throw new LogoRefuse('Logo trop lourd (1 Mo au plus).');
        }

        if (str_starts_with($contenu, "\x89PNG\r\n\x1a\n")) {
            return 'png';
        }

        self::verifierSvg($contenu);

        return 'svg';
    }

    private static function verifierSvg(string $contenu): void
    {
        if (preg_match('/<!DOCTYPE|<!ENTITY/i', $contenu) === 1) {
            throw new LogoRefuse('SVG refusé : déclaration DOCTYPE ou ENTITY.');
        }

        $document = new DOMDocument;
        $precedent = libxml_use_internal_errors(true);
        $lu = $document->loadXML($contenu, LIBXML_NONET);
        libxml_clear_errors();
        libxml_use_internal_errors($precedent);

        if (! $lu || $document->documentElement?->localName !== 'svg') {
            throw new LogoRefuse('Ni PNG ni SVG lisible.');
        }

        foreach ($document->getElementsByTagName('*') as $element) {
            /** @var DOMElement $element */
            if (in_array(strtolower($element->localName), self::ELEMENTS_INTERDITS, true)) {
                throw new LogoRefuse("SVG refusé : élément <{$element->localName}>.");
            }

            foreach ($element->attributes as $attribut) {
                $nom = strtolower($attribut->localName);
                $valeur = strtolower(preg_replace('/\s+/', '', $attribut->value) ?? '');

                if (str_starts_with($nom, 'on')) {
                    throw new LogoRefuse("SVG refusé : attribut {$attribut->nodeName}.");
                }

                if ($nom === 'href' && ! str_starts_with($valeur, '#')) {
                    throw new LogoRefuse('SVG refusé : lien vers une ressource extérieure.');
                }

                if (str_contains($valeur, 'javascript:') || preg_match('/url\((?!#)/', $valeur) === 1) {
                    throw new LogoRefuse("SVG refusé : valeur de {$attribut->nodeName}.");
                }
            }
        }
    }
}
