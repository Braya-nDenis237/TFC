<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Phone;
use App\Models\Arrival;
use App\Models\ProductVariant;

class PhoneSeeder extends Seeder
{
    public function run(): void
    {
        $variants = ProductVariant::with('product')->get();

        foreach ($variants as $variant) {

            // On ignore les accessoires
            if (!$variant->color || !$variant->storage) {
                continue;
            }

            $brand = $variant->product->brand;

            $arrival = match ($brand) {

                'Samsung' =>
                    Arrival::where(
                        'reference',
                        'ARR-2026-001'
                    )->first(),

                'Apple' =>
                    Arrival::where(
                        'reference',
                        'ARR-2026-002'
                    )->first(),

                'Tecno' =>
                    Arrival::where(
                        'reference',
                        'ARR-2026-003'
                    )->first(),

                'Infinix' =>
                    Arrival::where(
                        'reference',
                        'ARR-2026-004'
                    )->first(),

                default =>
                    Arrival::first(),
            };

            $quantity = rand(8, 20);

            for ($i = 0; $i < $quantity; $i++) {

                Phone::create([

                    'variant_id' => $variant->id,

                    'arrival_id' => $arrival?->id,

                    'shop_id' => 1,

                    'imei' => $this->generateImei(),

                    'reference_code' =>
                        'TEL-' .
                        strtoupper(
                            substr(
                                md5(
                                    uniqid()
                                ),
                                0,
                                8
                            )
                        ),

                    'condition' => 'neuf',

                    'purchase_price' =>
                        $variant->purchase_price,

                    'sale_price' =>
                        $variant->sale_price,

                    'status' => 'in_stock',
                ]);
            }
        }
    }

    private function generateImei(): string
    {
        return str_pad(
            mt_rand(
                100000000000000,
                999999999999999
            ),
            15,
            '0',
            STR_PAD_LEFT
        );
    }
}