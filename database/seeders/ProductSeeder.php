<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;
use App\Models\Category;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [

            // SMARTPHONES
            ['brand' => 'Samsung', 'category' => 'Smartphones'],
            ['brand' => 'Apple', 'category' => 'Smartphones'],
            ['brand' => 'Xiaomi', 'category' => 'Smartphones'],
            ['brand' => 'Tecno', 'category' => 'Smartphones'],
            ['brand' => 'Infinix', 'category' => 'Smartphones'],
            ['brand' => 'Itel', 'category' => 'Smartphones'],
            ['brand' => 'Huawei', 'category' => 'Smartphones'],
            ['brand' => 'Oppo', 'category' => 'Smartphones'],
            ['brand' => 'Vivo', 'category' => 'Smartphones'],
            ['brand' => 'Google Pixel', 'category' => 'Smartphones'],

            // TABLETTES
            ['brand' => 'iPad', 'category' => 'Tablettes'],
            ['brand' => 'Samsung Tab', 'category' => 'Tablettes'],
            ['brand' => 'Huawei MatePad', 'category' => 'Tablettes'],

            // MONTRES
            ['brand' => 'Apple Watch', 'category' => 'Montres Connectées'],
            ['brand' => 'Samsung Watch', 'category' => 'Montres Connectées'],
            ['brand' => 'Huawei Watch', 'category' => 'Montres Connectées'],

            // COQUES
            ['brand' => 'Coque Samsung', 'category' => 'Coques'],
            ['brand' => 'Coque iPhone', 'category' => 'Coques'],
            ['brand' => 'Coque Xiaomi', 'category' => 'Coques'],

            // CHARGEURS
            ['brand' => 'Chargeur Samsung', 'category' => 'Chargeurs'],
            ['brand' => 'Chargeur iPhone', 'category' => 'Chargeurs'],
            ['brand' => 'Chargeur Type-C', 'category' => 'Chargeurs'],

            // CABLES
            ['brand' => 'Cable USB-C', 'category' => 'Câbles USB'],
            ['brand' => 'Cable Lightning', 'category' => 'Câbles USB'],

            // POWERBANK
            ['brand' => 'Power Bank Oraimo', 'category' => 'Power Bank'],
            ['brand' => 'Power Bank Xiaomi', 'category' => 'Power Bank'],

            // ECOUTEURS
            ['brand' => 'AirPods', 'category' => 'Écouteurs'],
            ['brand' => 'Galaxy Buds', 'category' => 'Écouteurs'],
            ['brand' => 'Oraimo Earbuds', 'category' => 'Écouteurs'],

            // HAUT PARLEURS
            ['brand' => 'JBL', 'category' => 'Haut-parleurs'],
            ['brand' => 'Oraimo Speaker', 'category' => 'Haut-parleurs'],
        ];

        foreach ($products as $product) {

            $category = Category::where(
                'name',
                $product['category']
            )->first();

            if (!$category) {
                continue;
            }

            // Product::firstOrCreate(
            //     [
            //         'brand' => $product['brand'],
            //         'category_id' => $category->id,
            //         'shop_id' => 1,
            //     ]
            // );
            Product::firstOrCreate(
                [
                    'brand' => $product['brand'],
                    'category_id' => $category->id,
                    'shop_id' => 1,
                ],
                [
                    'shop_id' => 1,
                ]
            );
        }
    }
}
