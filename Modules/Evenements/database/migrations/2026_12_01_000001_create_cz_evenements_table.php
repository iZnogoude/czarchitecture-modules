<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /*
     * Journal des événements (motif « outbox ») : chaque événement est écrit dans la
     * même transaction que l'action qui le produit, puis poussé à n8n. Une action
     * enregistrée a donc toujours son événement, même si n8n est arrêté.
     */
    public function up(): void
    {
        Schema::create('cz_evenements', function (Blueprint $table): void {
            $table->id();
            $table->string('public_id', 40)->unique();
            $table->unsignedInteger('company_id');
            $table->string('type', 60);
            $table->json('donnees');
            $table->timestampTz('livre_le')->nullable();
            $table->unsignedInteger('tentatives')->default(0);
            $table->timestampTz('prochain_essai');
            $table->text('derniere_erreur')->nullable();
            $table->timestampsTz();

            $table->index(['livre_le', 'prochain_essai']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cz_evenements');
    }
};
