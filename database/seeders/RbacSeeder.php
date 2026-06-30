<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Role;
use App\Models\Permission;
use App\Models\User;

class RbacSeeder extends Seeder
{
    public function run()
    {
        //  1. PERMISSIONS
        $permissions = [

            'manage_users',
            'manage_shops',

            'view_products',
            'manage_products',

            'manage_phones',

            'create_sale',
            'view_sales',

            'view_stock',
            'manage_stock',

            'manage_repairs',

            'view_reports',
            'add_payment',
            'create_product',
            'edit_product',
            'delete_product',
            'create_product_variant',
            'create_phone',
            'edit_phone',
            'delete_phone',
            'view_phone',
            'validate_sales',
            'cancel_sales',
            'arrivals.create',
            'repairs.create',
            'edit_product_variant',
            'delete_product_variant',

        ];

        foreach ($permissions as $perm) {
            Permission::firstOrCreate(['name' => $perm]);
        }

        //  2. ROLES

        $admin = Role::firstOrCreate(['name' => 'admin']);
        $vendeur = Role::firstOrCreate(['name' => 'vendeur']);
        $technicien = Role::firstOrCreate(['name' => 'technicien']);
        $magasinier = Role::firstOrCreate(['name' => 'magasinier']);
        $caissiere = Role::firstOrCreate(['name' => 'caissiere']);

        //  3. ASSIGN PERMISSIONS

        // ADMIN → tout
        $admin->permissions()->sync(Permission::all());

        // VENDEUR
        $vendeur->permissions()->sync(
            Permission::whereIn('name', [
                'create_sale',
                'view_sales',
                'view_products',
                'manage_phones',
                'add_payment'
            ])->pluck('id')
        );


        // TECHNICIEN
        $technicien->permissions()->sync(
            Permission::whereIn('name', [
                'manage_repairs',
                'view_products',
                'manage_phones',
                'repairs.create'
            ])->pluck('id')
        );

        // MAGASINIER
        $magasinier->permissions()->sync(
            Permission::whereIn('name', [
                'view_products',
                'view_stock',
                'manage_stock',
                'manage_phones',
                'create_product',
                'edit_product',
                'delete_product',
                'create_product_variant',
                'create_phone',
                'edit_phone',
                'delete_phone',
                'view_phone',
                'arrivals.create',
                'edit_product_variant',
                'delete_product_variant',
            ])->pluck('id')
        );

        // CAISSIERE
        $caissiere->permissions()->sync(
            Permission::whereIn('name', [
                'create_sale',
                'view_sales',
                'view_products',
                'add_payment',
                'manage_phones',
                'validate_sales',
                'cancel_sales',
            ])->pluck('id')
        );

        //  4. ASSIGN ROLE AU USER 1 (ADMIN)
        $user = User::find(1);

        if ($user) {
            $user->roles()->sync([$admin->id]);
        }
    }
}
