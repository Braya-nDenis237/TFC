<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::table('repairs', function (Blueprint $table) {

            $table->foreignId('phone_id')
                ->nullable()
                ->after('id')
                ->constrained()
                ->nullOnDelete();

            $table->enum('type', [
                'stock_defect',
                'stock_repair',
                'customer_repair'
            ])
                ->default('customer_repair')
                ->after('phone_id');

            $table->string('client_name')
                ->nullable()
                ->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
