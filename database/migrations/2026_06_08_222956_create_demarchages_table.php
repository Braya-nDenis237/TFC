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
        Schema::create('demarchages', function (Blueprint $table) {

            $table->id();

            $table->foreignId('phone_id')
                ->constrained()
                ->cascadeOnDelete();

            $table->string('name');

            $table->string('phone');

            $table->decimal('expected_amount', 12, 2);

            $table->decimal('received_amount', 12, 2)
                ->default(0);

            $table->enum('status', [
                'out',
                'returned',
                'sold',
                'partial'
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
        Schema::dropIfExists('demarchages');
    }
};
