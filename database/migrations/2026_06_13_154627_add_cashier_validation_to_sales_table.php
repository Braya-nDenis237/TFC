<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('sales', function (Blueprint $table) {

            $table->foreignId('cashier_id')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->enum('validation_status', [
                'pending',
                'validated',
                'cancelled'
            ])->default('pending');

            $table->timestamp('validated_at')
                ->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('sales', function (Blueprint $table) {
            $table->dropForeign('sales_cashier_id_foreign');
            $table->dropColumn('cashier_id');
            $table->dropColumn('validation_status');
            $table->dropColumn('validated_at');
        });
    }
};
