<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Stock;
use App\Models\ProductVariant;

class StockSeeder extends Seeder
{
    public function run(): void
    {
        $variants = ProductVariant::with('product')->get();

        foreach ($variants as $variant) {

            // On ne garde que les accessoires
            if (
                $variant->color !== null ||
                $variant->storage !== null
            ) {
                continue;
            }

            Stock::updateOrCreate(
                [
                    'variant_id' => $variant->id,
                    'shop_id' => 1,
                ],
                [
                    'quantity' => rand(20, 150),
                    'min_stock' => rand(5, 15),
                ]
            );
        }
    }
}