<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rdv_reservations', function (Blueprint $table): void {
            $table->id();
            $table->string('public_id', 40)->unique();
            $table->unsignedInteger('company_id')->index();
            $table->foreignId('creneau_id')->constrained('rdv_creneaux')->restrictOnDelete();
            $table->string('type', 20);
            $table->string('nom', 200);
            $table->string('email', 254);
            $table->string('telephone', 40);
            $table->text('message')->nullable();
            $table->timestampTz('consentement_le');
            $table->timestampTz('annulee_le')->nullable();
            $table->timestampsTz();
        });

        // Un créneau n'est jamais réservé deux fois : une seule réservation non annulée.
        DB::statement('CREATE UNIQUE INDEX rdv_reservations_une_par_creneau '
            .'ON rdv_reservations (creneau_id) WHERE annulee_le IS NULL');
    }

    public function down(): void
    {
        Schema::dropIfExists('rdv_reservations');
    }
};
