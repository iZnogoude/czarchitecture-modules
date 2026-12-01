<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('dem_demandes', function (Blueprint $table): void {
            $table->id();
            $table->string('public_id', 40)->unique();
            $table->unsignedInteger('company_id')->index();
            $table->string('source', 20);
            $table->string('parcours', 20)->nullable();
            $table->json('reponses');
            $table->string('nom', 200);
            $table->string('prenom', 200)->nullable();
            $table->string('email', 254);
            $table->string('telephone', 40);
            $table->timestampTz('consentement_le');
            $table->timestampTz('lue_le')->nullable();
            $table->timestampsTz();

            $table->index(['company_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('dem_demandes');
    }
};
