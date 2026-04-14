<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Sale;
use App\Models\Repair;
use App\Models\Client;
use Inertia\Inertia;

class ReportController extends Controller
{
    public function index()
    {
        $shopId = activeShopId();
        $clients = Client::all();

        //  total ventes
        $salesTotal = Sale::where('shop_id', $shopId)
            ->sum('total');

        //  total réparations
        $repairsTotal = Repair::where('shop_id', $shopId)
            ->sum('price');

        //  ventes aujourd’hui
        $todaySales = Sale::where('shop_id', $shopId)
            ->whereDate('created_at', now())
            ->sum('total');

        //  réparations aujourd’hui
        $todayRepairs = Repair::where('shop_id', $shopId)
            ->whereDate('created_at', now())
            ->sum('price');

        return Inertia::render('Reports/ReportsIndex', [
            'salesTotal' => $salesTotal,
            'repairsTotal' => $repairsTotal,
            'todaySales' => $todaySales,
            'todayRepairs' => $todayRepairs,
            'salesCount' => Sale::where('shop_id', $shopId)->count(),
            'repairsCount' => Repair::where('shop_id', $shopId)->count(),
            'clientsCount' => Client::where('shop_id', $shopId)->count(),
            'clients' => $clients
        ]);
    }
}
