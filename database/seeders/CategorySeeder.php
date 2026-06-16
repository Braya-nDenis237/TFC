<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [

            [
                'name' => 'Smartphones',
                'is_serialized' => true,
            ],

            [
                'name' => 'Tablettes',
                'is_serialized' => true,
            ],

            [
                'name' => 'Montres Connectées',
                'is_serialized' => true,
            ],

            [
                'name' => 'Écouteurs',
                'is_serialized' => false,
            ],

            [
                'name' => 'Chargeurs',
                'is_serialized' => false,
            ],

            [
                'name' => 'Coques',
                'is_serialized' => false,
            ],

            [
                'name' => 'Films de Protection',
                'is_serialized' => false,
            ],

            [
                'name' => 'Power Bank',
                'is_serialized' => false,
            ],

            [
                'name' => 'Câbles USB',
                'is_serialized' => false,
            ],

            [
                'name' => 'Haut-parleurs',
                'is_serialized' => false,
            ],

        ];

        foreach ($categories as $category) {

            Category::firstOrCreate(
                ['name' => $category['name']],
                $category
            );
        }
    }
}
