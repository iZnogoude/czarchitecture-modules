<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('bpr_document_steps', function (Blueprint $table): void {
            // Who answered from the customer portal. Empty: a member recorded the answer.
            $table->unsignedInteger('customer_id')->nullable();
            // Last email telling the customer that it is their turn, and whether one failed.
            $table->timestamp('notified_at')->nullable();
            $table->boolean('notice_failed')->default(false);
        });
    }

    public function down(): void
    {
        Schema::table('bpr_document_steps', function (Blueprint $table): void {
            $table->dropColumn(['customer_id', 'notified_at', 'notice_failed']);
        });
    }
};
