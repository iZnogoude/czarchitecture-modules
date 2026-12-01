<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /*
     * Définition du questionnaire de découverte (questions, options, libellés), importée
     * depuis le contenu du site. Elle sert à afficher les réponses lisiblement. Elle vit
     * en base, pas dans le dépôt : c'est le contenu de l'agence.
     */
    public function up(): void
    {
        Schema::create('dem_questionnaires', function (Blueprint $table): void {
            $table->id();
            $table->unsignedInteger('company_id')->unique();
            $table->json('questions');
            $table->timestampsTz();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('dem_questionnaires');
    }
};
