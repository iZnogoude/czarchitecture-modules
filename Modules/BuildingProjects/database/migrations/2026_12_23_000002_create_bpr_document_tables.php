<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Kinds of documents, each with the usual steps its documents start with.
        Schema::create('bpr_document_types', function (Blueprint $table): void {
            $table->id();
            $table->unsignedInteger('company_id');
            $table->string('label', 80);
            $table->boolean('from_contractor')->default(false);
            $table->timestamps();

            $table->unique(['company_id', 'label']);
        });

        Schema::create('bpr_type_steps', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('type_id')->constrained('bpr_document_types')->cascadeOnDelete();
            $table->unsignedSmallInteger('position');
            $this->step($table);
        });

        Schema::create('bpr_documents', function (Blueprint $table): void {
            $table->id();
            $table->unsignedInteger('company_id')->index();
            $table->foreignId('project_id')->constrained('bpr_projects')->restrictOnDelete();
            $table->foreignId('type_id')->constrained('bpr_document_types')->restrictOnDelete();
            $table->foreignId('contractor_id')->nullable()->constrained('bpr_contractors')->restrictOnDelete();
            $table->string('name', 200);
            $table->string('currency', 3)->nullable();
            $table->string('state', 10);
            $table->timestamps();
        });

        Schema::create('bpr_document_versions', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('document_id')->constrained('bpr_documents')->cascadeOnDelete();
            $table->unsignedSmallInteger('number');
            // In hundredths. Each version has its own: a revised quote changes it.
            $table->bigInteger('amount')->nullable();
            $table->string('file_name', 255);
            $table->string('path', 255);
            $table->unsignedBigInteger('size');
            $table->char('sha256', 64);
            $table->string('user_name', 255);
            $table->timestamps();

            $table->unique(['document_id', 'number']);
        });

        // Each document has its own copy of the steps: changing a type never touches it.
        Schema::create('bpr_document_steps', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('document_id')->constrained('bpr_documents')->cascadeOnDelete();
            $table->unsignedSmallInteger('position');
            $table->unsignedSmallInteger('round')->default(1);
            $this->step($table);
            $table->string('state', 10);
            $table->date('started_on')->nullable();
            $table->timestamp('decided_at')->nullable();
            $table->string('decided_by', 255)->nullable();
            $table->unsignedSmallInteger('version')->nullable();
            // How the answer of someone else reached the member who recorded it.
            $table->string('channel', 10)->nullable();
            $table->text('comment')->nullable();
            $table->string('proof_name', 255)->nullable();
            $table->string('proof_path', 255)->nullable();
            $table->timestamps();
        });

        // Append-only history. `data` holds the facts, the screens write the sentence.
        Schema::create('bpr_document_events', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('document_id')->constrained('bpr_documents')->cascadeOnDelete();
            $table->string('kind', 20);
            $table->json('data');
            $table->string('user_name', 255);
            $table->timestamp('created_at');
        });
    }

    public function down(): void
    {
        foreach (['bpr_document_events', 'bpr_document_steps', 'bpr_document_versions', 'bpr_documents', 'bpr_type_steps', 'bpr_document_types'] as $table) {
            Schema::dropIfExists($table);
        }
    }

    private function step(Blueprint $table): void
    {
        $table->string('label', 200);
        $table->string('actor', 10);
        $table->foreignId('actor_type_id')->nullable()->constrained('bpr_options')->restrictOnDelete();
        $table->string('action', 10);
        $table->unsignedSmallInteger('days')->nullable();
    }
};
