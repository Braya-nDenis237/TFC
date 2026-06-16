<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;
use App\Models\ProductVariant;

class ProductVariantSeeder extends Seeder
{
    public function run(): void
    {
        $variants = [

            // Samsung
            [
                'brand' => 'Samsung',
                'model' => 'Galaxy A15',
                'color' => 'Noir',
                'storage' => 128,
                'purchase_price' => 85000,
                'sale_price' => 110000,
            ],
            [
                'brand' => 'Samsung',
                'model' => 'Galaxy A15',
                'color' => 'Bleu',
                'storage' => 256,
                'purchase_price' => 105000,
                'sale_price' => 135000,
            ],
            [
                'brand' => 'Samsung',
                'model' => 'Galaxy S24',
                'color' => 'Noir',
                'storage' => 256,
                'purchase_price' => 450000,
                'sale_price' => 550000,
            ],

            // Apple
            [
                'brand' => 'Apple',
                'model' => 'iPhone 13',
                'color' => 'Midnight',
                'storage' => 128,
                'purchase_price' => 320000,
                'sale_price' => 390000,
            ],
            [
                'brand' => 'Apple',
                'model' => 'iPhone 13',
                'color' => 'Starlight',
                'storage' => 256,
                'purchase_price' => 380000,
                'sale_price' => 450000,
            ],
            [
                'brand' => 'Apple',
                'model' => 'iPhone 15 Pro',
                'color' => 'Titanium',
                'storage' => 256,
                'purchase_price' => 700000,
                'sale_price' => 850000,
            ],

            // Tecno
            [
                'brand' => 'Tecno',
                'model' => 'Spark 20',
                'color' => 'Noir',
                'storage' => 128,
                'purchase_price' => 70000,
                'sale_price' => 95000,
            ],
            [
                'brand' => 'Tecno',
                'model' => 'Camon 30',
                'color' => 'Bleu',
                'storage' => 256,
                'purchase_price' => 140000,
                'sale_price' => 180000,
            ],

            // Infinix
            [
                'brand' => 'Infinix',
                'model' => 'Hot 40',
                'color' => 'Noir',
                'storage' => 128,
                'purchase_price' => 75000,
                'sale_price' => 100000,
            ],
            [
                'brand' => 'Infinix',
                'model' => 'Note 40',
                'color' => 'Vert',
                'storage' => 256,
                'purchase_price' => 150000,
                'sale_price' => 190000,
            ],
        ];

        $accessories = [

            [
                'brand' => 'Chargeur Samsung',
                'model' => '25W',
                'purchase_price' => 2500,
                'sale_price' => 5000,
            ],

            [
                'brand' => 'Chargeur iPhone',
                'model' => '20W',
                'purchase_price' => 4000,
                'sale_price' => 7000,
            ],

            [
                'brand' => 'Cable USB-C',
                'model' => '1m',
                'purchase_price' => 800,
                'sale_price' => 2000,
            ],

            [
                'brand' => 'Cable Lightning',
                'model' => '1m',
                'purchase_price' => 1200,
                'sale_price' => 2500,
            ],

            [
                'brand' => 'Coque Samsung',
                'model' => 'Galaxy A15',
                'purchase_price' => 500,
                'sale_price' => 1500,
            ],

            [
                'brand' => 'Coque iPhone',
                'model' => 'iPhone 13',
                'purchase_price' => 1000,
                'sale_price' => 3000,
            ],

            [
                'brand' => 'AirPods',
                'model' => 'Pro 2',
                'purchase_price' => 15000,
                'sale_price' => 25000,
            ],

            [
                'brand' => 'Galaxy Buds',
                'model' => 'Buds 2',
                'purchase_price' => 12000,
                'sale_price' => 20000,
            ],

            [
                'brand' => 'Power Bank Oraimo',
                'model' => '10000mAh',
                'purchase_price' => 5000,
                'sale_price' => 9000,
            ],
        ];

        foreach ($variants as $variant) {

            $product = Product::withoutGlobalScopes()
                ->where('brand', $variant['brand'])
                ->first();

            if (!$product) {
                continue;
            }

            ProductVariant::firstOrCreate(
                [
                    'product_id' => $product->id,
                    'model' => $variant['model'],
                    'color' => $variant['color'],
                    'storage' => $variant['storage'],
                ],
                [
                    'purchase_price' => $variant['purchase_price'],
                    'sale_price' => $variant['sale_price'],
                ]
            );
        }

        foreach ($accessories as $item) {

            $product = Product::withoutGlobalScopes()
                ->where('brand', $item['brand'])
                ->first();

            if (!$product) {
                continue;
            }

            ProductVariant::firstOrCreate(
                [
                    'product_id' => $product->id,
                    'model' => $item['model'],
                ],
                [
                    'color' => null,
                    'storage' => null,
                    'purchase_price' => $item['purchase_price'],
                    'sale_price' => $item['sale_price'],
                ]
            );
        }
    }
}
