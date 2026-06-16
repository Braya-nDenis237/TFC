<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Arrival;

class ArrivalSeeder extends Seeder
{
    public function run(): void
    {
        $arrivals = [

            [
                'reference' => 'ARR-2026-001',
                'supplier' => 'Samsung Cameroun',
                'arrival_date' => '2026-01-15',
                'notes' => 'Premier arrivage Samsung',
                'shop_id' => 1,
            ],

            [
                'reference' => 'ARR-2026-002',
                'supplier' => 'Apple Distribution',
                'arrival_date' => '2026-02-10',
                'notes' => 'Arrivage iPhone',
                'shop_id' => 1,
            ],

            [
                'reference' => 'ARR-2026-003',
                'supplier' => 'Tecno Mobile',
                'arrival_date' => '2026-03-05',
                'notes' => 'Arrivage Tecno',
                'shop_id' => 1,
            ],

            [
                'reference' => 'ARR-2026-004',
                'supplier' => 'Infinix Cameroun',
                'arrival_date' => '2026-04-20',
                'notes' => 'Arrivage Infinix',
                'shop_id' => 1,
            ],

            [
                'reference' => 'ARR-2026-005',
                'supplier' => 'Grossiste Accessoires',
                'arrival_date' => '2026-05-12',
                'notes' => 'Accessoires divers',
                'shop_id' => 1,
            ],
        ];

        foreach ($arrivals as $arrival) {

            Arrival::firstOrCreate(
                [
                    'reference' => $arrival['reference']
                ],
                $arrival
            );
        }
    }
}
