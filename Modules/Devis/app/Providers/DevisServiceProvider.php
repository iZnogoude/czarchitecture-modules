<?php

declare(strict_types=1);

namespace Modules\Devis\Providers;

use InvoiceShelf\Modules\Registry;
use InvoiceShelf\Modules\Support\ModuleServiceProvider;

/**
 * Portail client : le cœur (3.0.0-alpha.17) n'affiche les boutons Accepter et Refuser
 * d'un devis que pour un brouillon, statut que le portail ne montre jamais. Le script
 * ajoute la réponse sur la page d'un devis envoyé ou consulté, par l'API du portail
 * que le cœur fournit déjà. Ni menu, ni table, ni route. À retirer quand le cœur
 * affichera ses propres boutons (le script s'efface alors de lui-même).
 */
class DevisServiceProvider extends ModuleServiceProvider
{
    protected string $name = 'Devis';

    protected string $nameLower = 'devis';

    public function boot(): void
    {
        parent::boot();

        $chemin = module_path($this->name);

        Registry::registerScript('devis', $chemin.'/dist/init.js');
        Registry::registerStyle('devis', $chemin.'/dist/style.css');
    }
}
