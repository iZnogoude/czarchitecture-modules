<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /** Usual steps that become a handover; the contractor reads the new name. */
    private const HANDOVERS = [
        "Envoi du bon pour accord à l'entreprise" => 'Bon pour accord',
        "Retour à l'entreprise" => 'Facture validée',
        'Send the approval to the contractor' => 'Approved to proceed',
        'Reply to the contractor' => 'Invoice approved',
    ];

    public function up(): void
    {
        // Sign-in of a contractor's contact. Removing the contact removes the access.
        Schema::create('bpr_accounts', function (Blueprint $table): void {
            $table->id();
            $table->unsignedInteger('company_id');
            $table->foreignId('contact_id')->unique()->constrained('bpr_contacts')->cascadeOnDelete();
            $table->string('email', 254);
            // Empty until chosen, and again once the access is cut.
            $table->string('password')->nullable();
            // SHA-256 of the only link that can set the password.
            $table->string('token', 64)->nullable()->unique();
            $table->timestamp('token_until')->nullable();
            $table->timestamp('invited_at')->nullable();
            $table->timestamp('cut_at')->nullable();
            $table->timestamp('last_seen_at')->nullable();
            $table->timestamps();

            $table->unique(['company_id', 'email']);
        });
        Schema::table('bpr_document_steps', function (Blueprint $table): void {
            // What the office asks the contractor for, in words written for them.
            $table->text('request')->nullable();
        });
        Schema::table('bpr_documents', function (Blueprint $table): void {
            // Why the document stops, in words written for the contractor.
            $table->text('closing_note')->nullable();
        });

        foreach (self::HANDOVERS as $old => $new) {
            DB::table('bpr_type_steps')->where(['label' => $old, 'actor' => 'office', 'action' => 'task'])->update(['label' => $new, 'action' => 'handover']);
        }
    }

    public function down(): void
    {
        foreach (self::HANDOVERS as $old => $new) {
            DB::table('bpr_type_steps')->where(['label' => $new, 'action' => 'handover'])->update(['label' => $old]);
        }
        foreach (['bpr_type_steps', 'bpr_document_steps'] as $table) {
            DB::table($table)->where('action', 'handover')->update(['action' => 'task']);
        }
        Schema::table('bpr_documents', fn (Blueprint $table) => $table->dropColumn('closing_note'));
        Schema::table('bpr_document_steps', fn (Blueprint $table) => $table->dropColumn('request'));
        Schema::dropIfExists('bpr_accounts');
    }
};
