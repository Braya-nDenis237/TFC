<?php

namespace App\Http\Controllers;

use App\Models\Shop;
use App\Models\Sale;
use App\Models\Repair;
use Inertia\Inertia;

class DashboardController extends Controller
{
    // public function index()
    // {
    //     $user = auth()->user();

    //     $activeShopId = session('active_shop_id') ?? $user->shop_id;

    //     $activeShop = Shop::find($activeShopId);

    //     // 🔥 sécurité fallback
    //     if (!$activeShop) {
    //         $activeShop = Shop::first();
    //     }

    //     // 🔥 petites stats rapides (UX pro)
    //     $salesToday = Sale::all()
    //         // ->whereDate('created_at', now())
    //         ->sum('total');

    //     $repairsToday = Repair::all()
    //         // ->whereDate('created_at', now())
    //         ->sum('price');

    //     return Inertia::render('Dashboard', [
    //         'shops' => Shop::all(),
    //         'activeShop' => $activeShop,
    //         'stats' => [
    //             'salesToday' => $salesToday,
    //             'repairsToday' => $repairsToday
    //         ],
    //         'auth' => [
    //             'user' => $user
    //         ]
    //     ]);
    // }
    public function index()
    {
        $user = auth()->user();

        $activeShopId = session('active_shop_id') ?? $user->shop_id;

        $activeShop = \App\Models\Shop::find($activeShopId);

        $roles = $user->roles->pluck('name');

        // 🔥 STATS GLOBALES
        $salesToday = \App\Models\Sale::whereDate('created_at', now())->sum('total');
        $repairsToday = \App\Models\Repair::whereDate('created_at', now())->sum('price');

        $lowStock = \App\Models\Stock::whereColumn('quantity', '<=', 'min_stock')->count();

        return Inertia::render('Dashboard', [
            'shops' => Shop::all(),
            'roles' => $roles,
            'activeShop' => $activeShop,
            'stats' => [
                'salesToday' => $salesToday,
                'repairsToday' => $repairsToday,
                'lowStock' => $lowStock
            ],
            'auth' => [
                'user' => $user
            ]
        ]);
    }
}
