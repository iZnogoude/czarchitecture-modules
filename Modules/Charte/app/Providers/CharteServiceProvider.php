<?php

declare(strict_types=1);

namespace Modules\Charte\Providers;

use InvoiceShelf\Modules\Registry;
use InvoiceShelf\Modules\Support\ModuleServiceProvider;
use Modules\Charte\Console\AppliquerCharte;
use Modules\Charte\Console\PreparerDevis;

/**
 * Charte de l'agence, sur le portail client, le back-office et les devis PDF.
 * Pages : une feuille de style et un script chargés partout, qui n'agissent que sous les
 * classes .theme-czarchitecture (portail) et .theme-czarchitecture-gestion (back-office),
 * posées par le cœur d'après les réglages de charte:appliquer. Devis : un modèle PDF (resources/views/pdf) et ses mentions, modifiables
 * dans le menu « Mentions des devis ». Ni table, ni permission.
 */
class CharteServiceProvider extends ModuleServiceProvider
{
    protected string $name = 'Charte';

    protected string $nameLower = 'charte';

    public function boot(): void
    {
        parent::boot();

        $chemin = module_path($this->name);

        Registry::registerScript('charte', $chemin.'/dist/init.js');
        Registry::registerStyle('charte', $chemin.'/dist/style.css');

        Registry::registerMenu('charte', [
            'title' => 'charte::devis.menu',
            'link' => '/admin/modules/charte/settings',
            'icon' => 'DocumentTextIcon',
            'group' => 'admin',
            'priority' => 35,
        ]);

        $champ = fn (string $cle, string $type, int $max): array => [
            'key' => $cle, 'type' => $type, 'label' => "charte::devis.{$cle}", 'default' => '',
            'rules' => ['nullable', 'string', "max:{$max}"],
        ];
        Registry::registerSettings('charte', ['sections' => [[
            'title' => 'charte::devis.section',
            'fields' => [
                $champ('mention_devis', 'textarea', 600),
                $champ('mention_tva', 'text', 200),
                $champ('identite', 'textarea', 400),
            ],
        ]]]);

        if ($this->app->runningInConsole()) {
            $this->commands([AppliquerCharte::class, PreparerDevis::class]);
        }
    }
}
