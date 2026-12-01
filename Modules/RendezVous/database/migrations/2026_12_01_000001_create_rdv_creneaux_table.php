<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rdv_creneaux', function (Blueprint $table): void {
            $table->id();
            $table->string('public_id', 40)->unique();
            $table->unsignedInteger('company_id')->index();
            $table->timestampTz('debut');
            $table->timestampTz('fin');
            $table->json('types');
            $table->timestampsTz();

            $table->index(['company_id', 'debut']);
        });

        // Deux créneaux d'une même société ne se chevauchent jamais : la base l'interdit.
        // btree_gist permet de mêler l'égalité sur company_id et le recouvrement d'intervalles.
        DB::statement('CREATE EXTENSION IF NOT EXISTS btree_gist');
        DB::statement('ALTER TABLE rdv_creneaux ADD CONSTRAINT rdv_creneaux_sans_chevauchement '
            .'EXCLUDE USING gist (company_id WITH =, tstzrange(debut, fin) WITH &&)');
        DB::statement('ALTER TABLE rdv_creneaux ADD CONSTRAINT rdv_creneaux_fin_apres_debut CHECK (fin > debut)');
    }

    public function down(): void
    {
        Schema::dropIfExists('rdv_creneaux');
    }
};
