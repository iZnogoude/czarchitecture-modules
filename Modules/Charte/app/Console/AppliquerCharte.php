<?php

declare(strict_types=1);

namespace Modules\Charte\Console;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use InvoiceShelf\Modules\Contracts\Host\SettingsStore;
use Modules\Charte\Support\Charte;
use Modules\Charte\Support\Logo;
use Modules\Charte\Support\LogoRefuse;

/**
 * Donne au portail client et au back-office la charte de l'agence : thème, titre, textes
 * de connexion et, si fourni, logo.
 * Relançable : sans --logo, le logo en place est gardé ; un nouveau logo remplace
 * l'ancien (nom tiré de son contenu, pour que les navigateurs ne gardent pas l'ancien).
 *
 *   php artisan charte:appliquer --logo=/chemin/logo.svg
 *   php artisan charte:appliquer --logo=- < logo.svg        (entrée standard)
 */
final class AppliquerCharte extends Command
{
    protected $signature = 'charte:appliquer
        {--logo= : Logo SVG ou PNG (« - » : entrée standard)}
        {--titre= : Titre de l\'onglet (par défaut celui de la configuration)}
        {--societe= : Société (par défaut SITE_PUBLIC_COMPANY_ID)}';

    protected $description = 'Applique la charte de l\'agence au portail client et au back-office';

    public function handle(SettingsStore $reglages): int
    {
        $societe = (int) ($this->option('societe') ?: config('charte.societe'));

        if (! DB::table('companies')->where('id', $societe)->exists()) {
            $this->components->error("Société introuvable : {$societe}");

            return self::FAILURE;
        }

        $logo = null;

        if ($this->option('logo') !== null) {
            $contenu = $this->lireLogo((string) $this->option('logo'));

            if ($contenu === null) {
                return self::FAILURE;
            }

            try {
                $extension = Logo::verifier($contenu);
            } catch (LogoRefuse $refus) {
                $this->components->error($refus->getMessage());

                return self::FAILURE;
            }

            $logo = Charte::DOSSIER.'/logo-'.substr(hash('sha256', $contenu), 0, 12).'.'.$extension;
            $disque = Storage::disk('public');

            foreach ($disque->files(Charte::DOSSIER) as $ancien) {
                if ($ancien !== $logo) {
                    $disque->delete($ancien);
                }
            }

            $disque->put($logo, $contenu);
            $reglages->putCompany($societe, Charte::REGLAGE_LOGO, $logo);
        }

        $titre = trim((string) ($this->option('titre') ?: config('charte.titre')));
        $reglages->putCompany($societe, Charte::REGLAGE_THEME, Charte::THEME);
        $reglages->putCompany($societe, Charte::REGLAGE_TITRE, $titre);

        $logo ??= $reglages->getCompany($societe, Charte::REGLAGE_LOGO);
        $reglages->putGlobal(Charte::GESTION_THEME, Charte::THEME_GESTION);
        $reglages->putGlobal(Charte::GESTION_TITRE, $titre);
        $reglages->putGlobal(Charte::GESTION_CARTE, (string) config('charte.gestion.carte'));
        $reglages->putGlobal(Charte::GESTION_SOUS_TITRE, (string) config('charte.gestion.sous_titre'));

        if ($logo) {
            foreach (Charte::GESTION_LOGOS as $cle) {
                $reglages->putGlobal($cle, $logo);
            }
        }

        $this->components->info("Charte appliquée au back-office et au portail de la société {$societe}.");
        $this->components->twoColumnDetail('Thème', Charte::THEME);
        $this->components->twoColumnDetail('Titre', $titre);
        $this->components->twoColumnDetail('Logo', (string) ($logo ?: 'aucun'));

        return self::SUCCESS;
    }

    private function lireLogo(string $source): ?string
    {
        if ($source === '-') {
            $contenu = stream_get_contents(STDIN, Logo::TAILLE_MAX + 1);

            return is_string($contenu) ? $contenu : null;
        }

        if (! is_file($source) || ! is_readable($source)) {
            $this->components->error("Fichier illisible : {$source}");

            return null;
        }

        return (string) file_get_contents($source, length: Logo::TAILLE_MAX + 1);
    }
}
