<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('phones', function (Blueprint $table) {

            $table->foreignId('arrival_id')
                ->nullable()
                ->after('variant_id')
                ->constrained()
                ->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('phones', function (Blueprint $table) {

            $table->dropForeign(['arrival_id']);
            $table->dropColumn('arrival_id');
        });
    }
};
