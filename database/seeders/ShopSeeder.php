<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Shop;

class ShopSeeder extends Seeder
{
    public function run(): void
    {
        $Shop = [

            [
                'name' => 'TCF-Douala',
            ],

            [
                'name' => 'TCF-Yaoundé',
            ],

        ];

        foreach ($Shop as $shop) {

            Shop::firstOrCreate(
                ['name' => $shop['name']],
                $shop
            );
        }
    }
}
