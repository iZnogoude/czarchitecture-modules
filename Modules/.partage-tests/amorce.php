<?php

/*
 * Amorce commune aux tests de nos modules, lancés dans le vrai InvoiceShelf sur
 * PostgreSQL (`./bo tests Modules/<Module>/tests`). Dossier caché : ni le cœur ni
 * nwidart ne le prennent pour un module.
 */

declare(strict_types=1);

use App\Domains\Accounts\Models\User;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Laravel\Sanctum\Sanctum;

if (! function_exists('cz_reinitialiser_sequences')) {
    /**
     * Remet chaque séquence PostgreSQL à MAX(id)+1 : les séquences ne reculent pas
     * avec la transaction de test, et les fabriques du cœur supposent l'id 1.
     */
    function cz_reinitialiser_sequences(): void
    {
        if (DB::getDriverName() !== 'pgsql') {
            return;
        }

        DB::unprepared(<<<'SQL'
            DO $$
            DECLARE r record;
            BEGIN
              FOR r IN
                SELECT n.nspname AS nsp, t.relname AS tbl, a.attname AS col,
                       quote_ident(sn.nspname) || '.' || quote_ident(s.relname) AS seq
                FROM pg_class s
                JOIN pg_namespace sn ON sn.oid = s.relnamespace
                JOIN pg_depend d ON d.objid = s.oid AND d.deptype IN ('a', 'i')
                JOIN pg_class t ON t.oid = d.refobjid
                JOIN pg_namespace n ON n.oid = t.relnamespace
                JOIN pg_attribute a ON a.attrelid = t.oid AND a.attnum = d.refobjsubid
                WHERE s.relkind = 'S' AND n.nspname = 'public'
              LOOP
                EXECUTE format('SELECT setval(%L, COALESCE((SELECT MAX(%I) FROM %I.%I), 0) + 1, false)',
                               r.seq, r.col, r.nsp, r.tbl);
              END LOOP;
            END $$;
        SQL);
    }

    /**
     * Prépare une installation comme en vrai : société et propriétaire du cœur, puis
     * le module installé par la commande officielle (migrations, activation,
     * permissions accordées au propriétaire). Rend le propriétaire et sa société.
     *
     * @return array{proprietaire: User, societe: int}
     */
    function cz_installation(string $module): array
    {
        cz_reinitialiser_sequences();
        Artisan::call('db:seed', ['--class' => 'DatabaseSeeder', '--force' => true]);

        // Les modules dont il dépend (module_dependencies) d'abord, comme en vrai.
        foreach ([...cz_dependances($module), $module] as $aInstaller) {
            $code = Artisan::call('install:module', ['module' => $aInstaller, 'version' => '0.0.0-test']);
            if ($code !== 0) {
                throw new RuntimeException("Installation du module {$aInstaller} impossible : ".Artisan::output());
            }
        }

        // La console a été construite avant le démarrage du module : on la jette pour
        // qu'elle soit reconstruite avec les commandes qu'il déclare (en production, le
        // module est installé avant tout lancement d'artisan).
        app(\Illuminate\Contracts\Console\Kernel::class)->setArtisan(null);

        $proprietaire = User::query()->where('role', 'super admin')->firstOrFail();

        return ['proprietaire' => $proprietaire, 'societe' => (int) $proprietaire->companies()->firstOrFail()->id];
    }

    /**
     * Dossiers des modules dont dépend un module (champ `module_dependencies` de son
     * module.json, par slug), dépendances des dépendances comprises.
     *
     * @return list<string>
     */
    function cz_dependances(string $module): array
    {
        $dossiers = [];
        foreach (glob(base_path('Modules/*/module.json')) as $manifeste) {
            $dossiers[json_decode((string) file_get_contents($manifeste), true)['slug'] ?? ''] = basename(dirname($manifeste));
        }

        $manifeste = json_decode((string) file_get_contents(base_path("Modules/{$module}/module.json")), true);
        $resultat = [];
        foreach (array_keys($manifeste['module_dependencies'] ?? []) as $slug) {
            $dossier = $dossiers[$slug] ?? throw new RuntimeException("Module requis introuvable : {$slug}");
            $resultat = [...$resultat, ...cz_dependances($dossier), $dossier];
        }

        return array_values(array_unique($resultat));
    }

    /** Un membre de la société sans aucun rôle, donc sans les permissions du module. */
    function cz_membre_sans_permission(int $societe): User
    {
        $membre = User::factory()->create(['role' => 'user']);
        $membre->companies()->attach($societe);

        return $membre;
    }

    /** Agit en tant que cet utilisateur, dans cette société (en-tête `company`). */
    function cz_agir_en_tant_que(User $utilisateur, int $societe): void
    {
        Sanctum::actingAs($utilisateur, ['*']);
        test()->withHeaders(['company' => (string) $societe]);
    }
}
