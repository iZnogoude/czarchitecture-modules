<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /* Qui a annulé (visiteur ou agence) et quand le rappel est parti (une seule fois). */
    public function up(): void
    {
        Schema::table('rdv_reservations', function (Blueprint $table): void {
            $table->string('annulee_par', 20)->nullable()->after('annulee_le');
            $table->timestampTz('rappel_envoye_le')->nullable()->after('annulee_par');
        });
    }

    public function down(): void
    {
        Schema::table('rdv_reservations', function (Blueprint $table): void {
            $table->dropColumn(['annulee_par', 'rappel_envoye_le']);
        });
    }
};
