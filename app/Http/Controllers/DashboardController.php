<?php

namespace App\Http\Controllers;

use App\Models\Shop;
use App\Models\User;
use App\Models\Sale;
use App\Models\Repair;
use App\Models\Stock;
use App\Models\Phone;
use App\Models\Product;
use App\Models\Demarchage;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        if ($user->role === 'admin') {
            $activeShopId = session('active_shop_id') ?? $user->shop_id;
        } else {
            $activeShopId = $user->shop_id;
        }

        $activeShop = \App\Models\Shop::find($activeShopId);

        $roles = $user->roles()->pluck('name');
        $permissions = $user->roles()
            ->with('permissions')
            ->get()
            ->pluck('permissions')
            ->flatten()
            ->pluck('name')
            ->unique()
            ->values();

        //  STATS GLOBALES
        $salesToday = Sale::where('shop_id', $activeShopId)
            ->whereDate('created_at', today())
            ->sum('total');

        $repairsToday = Repair::where('shop_id', $activeShopId)
            ->whereDate('created_at', today())
            ->sum('price');

        $lowStock = Stock::where('shop_id', $activeShopId)
            ->whereColumn('quantity', '<=', 'min_stock')
            ->count();

        $productsCount = Product::where('shop_id', $activeShopId)->count();

        $salesPending = Sale::where('shop_id', $activeShopId)
            ->where('validation_status', 'pending')
            ->count();

        $phonesInStock = Phone::where('shop_id', $activeShopId)
            ->where('status', 'in_stock')
            ->count();

        $phonesReserved = Phone::where('shop_id', $activeShopId)
            ->where('status', 'reserved')
            ->count();

        $phonesRepair = Phone::where('shop_id', $activeShopId)
            ->where('status', 'repair')
            ->count();

        $repairsPending = Repair::where('shop_id', $activeShopId)
            ->where('status', 'pending')
            ->count();

        $repairsProgress = Repair::where('shop_id', $activeShopId)
            ->where('status', 'in_progress')
            ->count();

        $repairsDone = Repair::where('shop_id', $activeShopId)
            ->where('status', 'done')
            ->count();

        $repairsReady = Repair::where('shop_id', $activeShopId)
            ->where('status', 'done')
            ->count();

        $phonesOut = Demarchage::where('status', 'out')
            ->count();

        $phonesReturned = Demarchage::where('status', 'returned')
            ->count();

        $phonesSoldByDemarchage = Demarchage::where('status', 'sold')
            ->count();

        $productsCount = Product::count();

        $employeesCount = User::where('shop_id', $activeShopId)
            ->count();

        $salesTodayCount = Sale::where('shop_id', $activeShopId)
            ->whereDate('created_at', today())
            ->count();

        $averageSale =
            $salesTodayCount > 0
            ? round($salesToday / $salesTodayCount)
            : 0;



        return Inertia::render('Dashboard', [
            'shops' => Shop::all(),
            'roles' => $roles,
            'activeShop' => $activeShop,
            'stats' => [

                'salesToday' => $salesToday,
                'repairsToday' => $repairsToday,
                'lowStock' => $lowStock,

                'phonesInStock' => $phonesInStock,
                'phonesReserved' => $phonesReserved,
                'phonesRepair' => $phonesRepair,

                'repairsPending' => $repairsPending,
                'repairsProgress' => $repairsProgress,
                'repairsDone' => $repairsDone,
                'repairsReady' => $repairsReady,

                'phonesOut' => $phonesOut,
                'phonesReturned' => $phonesReturned,
                'phonesSoldByDemarchage' => $phonesSoldByDemarchage,

                'productsCount' => $productsCount,
                'employeesCount' => $employeesCount,

                'salesTodayCount' => $salesTodayCount,
                'averageSale' => $averageSale,
                'salesPending' => $salesPending,
            ],
            'auth' => [
                'user' => $user,
                'permissions' => $permissions,
            ]
        ]);
    }
}
