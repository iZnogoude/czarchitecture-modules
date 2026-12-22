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

    /** Valeur du réglage admin_portal_theme : classe theme-czarchitecture-gestion. */
    public const THEME_GESTION = 'czarchitecture-gestion';

    /** Réglages globaux du cœur que le module renseigne pour le back-office. */
    public const GESTION_THEME = 'admin_portal_theme';

    public const GESTION_TITRE = 'admin_page_title';

    public const GESTION_CARTE = 'login_page_heading';

    public const GESTION_SOUS_TITRE = 'login_page_description';

    /** Menu de gauche et page de connexion : le même fichier que le portail. */
    public const GESTION_LOGOS = ['admin_portal_logo', 'login_page_logo'];

    /** Dossier du disque public, le seul que le proxy du portail sert sous /storage. */
    public const DOSSIER = 'charte';
}
