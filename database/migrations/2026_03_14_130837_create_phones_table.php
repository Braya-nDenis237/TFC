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
        Schema::create('phones', function (Blueprint $table) {

            $table->id();

            $table->foreignId('variant_id')
                ->constrained('product_variants')
                ->cascadeOnDelete();
            $table->foreignId('shop_id')->constrained()->cascadeOnDelete();

            $table->string('imei')->unique();

            $table->string('reference_code')->unique();

            $table->enum('condition', [
                'neuf',
                'reconditionne',
                'occasion'
            ]);

            $table->decimal('purchase_price', 10, 2);
            $table->decimal('sale_price', 10, 2);

            $table->enum('status', [
                'in_stock',
                'sold',
                'reserved',
                'repair'
            ])->default('in_stock');

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('phones');
    }
};
