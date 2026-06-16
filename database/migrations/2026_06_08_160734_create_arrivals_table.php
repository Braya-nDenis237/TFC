<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('arrivals', function (Blueprint $table) {

            $table->id();

            $table->string('reference')->nullable();

            $table->string('supplier')->nullable();

            $table->date('arrival_date');

            $table->text('notes')->nullable();

            $table->foreignId('shop_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('arrivals');
    }
};
