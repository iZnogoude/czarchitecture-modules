<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Lists each company edits itself: contractor types and trades.
        Schema::create('bpr_options', function (Blueprint $table): void {
            $table->id();
            $table->unsignedInteger('company_id');
            $table->string('kind', 10);
            $table->string('label', 80);
            $table->timestamps();

            $table->unique(['company_id', 'kind', 'label']);
        });

        Schema::create('bpr_contractors', function (Blueprint $table): void {
            $table->id();
            $table->unsignedInteger('company_id')->index();
            $table->string('name', 200);
            $table->foreignId('type_id')->constrained('bpr_options')->restrictOnDelete();
            $table->foreignId('trade_id')->constrained('bpr_options')->restrictOnDelete();
            $table->string('registration_number', 40)->nullable();
            $table->string('address', 500)->nullable();
            $table->string('insurer', 200)->nullable();
            $table->string('insurance_policy', 100)->nullable();
            $table->date('insurance_until')->nullable();
            $table->text('note')->nullable();
            $table->timestamp('archived_at')->nullable();
            $table->timestamps();
        });

        // The first contact (lowest position) is the one e-mails go to.
        Schema::create('bpr_contacts', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('contractor_id')->constrained('bpr_contractors')->cascadeOnDelete();
            $table->unsignedSmallInteger('position')->default(0);
            $table->string('name', 200);
            $table->string('role', 120)->nullable();
            $table->string('email', 254)->nullable();
            $table->string('phone', 40)->nullable();
            $table->timestamps();
        });

        // The customer belongs to the host: its name is kept, so a project stays
        // readable if the customer is deleted there.
        Schema::create('bpr_projects', function (Blueprint $table): void {
            $table->id();
            $table->unsignedInteger('company_id')->index();
            $table->unsignedBigInteger('customer_id')->index();
            $table->string('customer_name', 255);
            $table->string('name', 200);
            $table->string('address', 500)->nullable();
            $table->string('phase', 20);
            $table->date('starts_on')->nullable();
            $table->timestamp('archived_at')->nullable();
            $table->timestamps();
        });

        Schema::create('bpr_lots', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('project_id')->constrained('bpr_projects')->cascadeOnDelete();
            $table->foreignId('contractor_id')->constrained('bpr_contractors')->restrictOnDelete();
            $table->string('label', 200);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['bpr_lots', 'bpr_projects', 'bpr_contacts', 'bpr_contractors', 'bpr_options'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
