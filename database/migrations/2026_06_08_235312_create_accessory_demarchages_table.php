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
        Schema::create('accessory_demarchages', function (Blueprint $table) {

            $table->id();

            $table->foreignId('variant_id')
                ->constrained('product_variants')
                ->cascadeOnDelete();

            $table->foreignId('shop_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->string('name');

            $table->string('phone');

            $table->integer('quantity');

            $table->decimal('expected_amount', 12, 2);

            $table->enum('status', [
                'out',
                'sold',
                'returned'
            ])->default('out');

            $table->text('notes')->nullable();

            $table->timestamp('out_date');

            $table->timestamp('return_date')
                ->nullable();

            $table->foreignId('user_id')
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('accessory_demarchages');
    }
};
