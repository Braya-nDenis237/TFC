<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('product_variants', function (Blueprint $table) {
            $table->decimal('purchase_price', 12, 2)
                ->nullable()
                ->after('storage');

            $table->decimal('sale_price', 12, 2)
                ->nullable()
                ->after('purchase_price');
        });
    }

    public function down(): void
    {
        Schema::table('product_variants', function (Blueprint $table) {
            $table->dropColumn([
                'purchase_price',
                'sale_price'
            ]);
        });
    }
};
