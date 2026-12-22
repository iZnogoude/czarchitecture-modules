<?php

declare(strict_types=1);

namespace Modules\Charte\Providers;

use InvoiceShelf\Modules\Registry;
use InvoiceShelf\Modules\Support\ModuleServiceProvider;
use Modules\Charte\Console\AppliquerCharte;
use Modules\Charte\Console\PreparerDevis;

/**
 * Charte de l'agence, sur le portail client et sur les devis PDF.
 * Portail : une feuille de style et un script chargés sur toutes les pages, qui
 * n'agissent que sous la classe .theme-czarchitecture (posée par le cœur sur le portail
 * seulement). Devis : un modèle PDF (resources/views/pdf) et ses mentions, modifiables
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
