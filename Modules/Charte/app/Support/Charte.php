<?php

declare(strict_types=1);

namespace Modules\Charte\Support;

/**
 * Noms partagés par la commande et le nettoyage à la désinstallation.
 */
final class Charte
{
    /** Valeur du réglage customer_portal_theme : classe theme-czarchitecture. */
    public const THEME = 'czarchitecture';

    /** Réglages de société du cœur que le module renseigne. */
    public const REGLAGE_THEME = 'customer_portal_theme';

    public const REGLAGE_TITRE = 'customer_portal_page_title';

    public const REGLAGE_LOGO = 'customer_portal_logo';

    /** Dossier du disque public, le seul que le proxy du portail sert sous /storage. */
    public const DOSSIER = 'charte';
}
