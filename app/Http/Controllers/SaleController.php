<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\Payment;
use App\Models\Phone;
use Inertia\Inertia;
use Carbon\Carbon;
use App\Models\Client;
use Illuminate\Support\Facades\DB;
use Barryvdh\DomPDF\Facade\Pdf;

class SaleController extends Controller
{

    public function index(Request $request)
    {

        $shopId = activeShopId();
        $query = Sale::with('client')
            ->where('shop_id', activeShopId());
        // $clients = Client::all();

        if ($request->client_id) {
            $query->where('client_id', $request->client_id);
        }

        $overdueSales = Sale::where('payment_status', '!=', 'paid')
            ->whereDate('due_date', '<', now())
            ->get();

        // $sales = Sale::with('items.phone.variant.product', 'user')
        //     ->where('shop_id', $shopId)
        //     ->latest()
        //     ->get();

        $sales = $query->latest()->get();

        return Inertia::render('Sales/SalesIndex', [
            'sales' => $sales,
            'overdueSales' => $overdueSales,
            'clients' => \App\Models\Client::where('shop_id', activeShopId())->get(),
            'filters' => $request->only('client_id')

        ]);
    }



    public function invoice($id)
    {
        // $sale = Sale::with('items.phone.variant.product', 'user')
        //     ->findOrFail($id);
        $sale = \App\Models\Sale::with([
            'client',
            'items.phone.variant.product'
        ])->findOrFail($id);

        if ($sale->shop_id != activeShopId()) {
            abort(403);
        }

        // $pdf = Pdf::loadView('invoice', compact('sale'));
        $pdf = \Barryvdh\DomPDF\Facade\Pdf::loadView('invoice', [
            'sale' => $sale
        ])->setPaper('A4');

        return $pdf->download('facture_' . $sale->invoice_number . '.pdf');
        // return $pdf->stream('facture_' . $sale->invoice_number . '.pdf');
    }


    public function store(Request $request)
    {
        $shopId = activeShopId();

        $total = $request->total;
        $paid = $request->paid_amount ?? 0;
        $remaining = $total - $paid;

        $status = 'unpaid';
        $clientId = $request->client_id;

        if (!$clientId && $request->client_name) {
            $client = Client::firstOrCreate([
                'phone' => $request->client_phone
            ], [
                'name' => $request->client_name,
                'shop_id' => activeShopId()
            ]);

            $clientId = $client->id;
        }

        if ($remaining <= 0) {
            $status = 'paid';
        } elseif ($paid > 0) {
            $status = 'partial';
        }
        $lastSale = Sale::orderBy('id', 'desc')->first();

        $nextNumber = $lastSale ? $lastSale->id + 1 : 1;

        $invoiceNumber = 'FAC-' . date('Y') . '-' . str_pad($nextNumber, 4, '0', STR_PAD_LEFT);
        $sale = Sale::create([
            // 'client_name' => $request->client_name,
            'total' => $request->total,
            'user_id' => auth()->id(),
            'shop_id' => activeShopId(),
            'paid' => $paid,
            'remaining' => max(0, $remaining),
            'payment_status' => $status,
            'invoice_number' => $invoiceNumber,
            'client_id' => $clientId,
        ]);

        foreach ($request->items as $item) {

            $phone = Phone::find($item['id']);

            if ($status === 'paid') {
                $phone->update(['status' => 'sold']);
            } else {
                $phone->update(['status' => 'reserved']);
            }

            // TELEPHONE
            if (isset($item['imei'])) {

                SaleItem::create([
                    'sale_id' => $sale->id,
                    'phone_id' => $item['id'],
                    'price' => $item['sale_price']
                ]);

                Phone::where('id', $item['id'])
                    ->where('shop_id', $shopId) //  sécurité
                    ->update(['status' => 'sold']);
            }

            // ACCESSOIRE
            if (isset($item['variant_id'])) {

                SaleItem::create([
                    'sale_id' => $sale->id,
                    'variant_id' => $item['variant_id'],
                    'price' => $item['sale_price']
                ]);

                $stock = \App\Models\Stock::where('variant_id', $item['variant_id'])
                    ->where('shop_id', $shopId)
                    ->first();

                if ($stock && $stock->quantity >= $item['quantity']) {

                    $stock->quantity -= $item['quantity'];
                    $stock->save();

                    \App\Models\StockMovement::create([
                        'variant_id' => $item['variant_id'],
                        'type' => 'out',
                        'quantity' => $item['quantity'],
                        'reason' => 'vente',
                        'user_id' => auth()->id()
                    ]);
                }
            }
        }
        logActivity(
            'create_sale',
            'Nouvelle vente ID: ' . $sale->id
        );

        return back()->with('success', 'Vente effectuée');
    }



    public function stats(Request $request)
    {
        $shopId = activeShopId();

        $baseQuery = Sale::where('shop_id', $shopId);

        // CLONE pour éviter bugs
        $query = clone $baseQuery;

        // 📅 FILTRE
        if ($request->period === 'today') {
            $query->whereDate('created_at', Carbon::today());
        }

        if ($request->period === 'week') {
            $query->whereBetween('created_at', [
                Carbon::now()->startOfWeek(),
                Carbon::now()->endOfWeek()
            ]);
        }

        if ($request->period === 'month') {
            $query->whereMonth('created_at', Carbon::now()->month);
        }

        // KPI
        $totalRevenue = (clone $query)->sum('total');
        $totalSales = (clone $query)->count();

        // 📊 ventes par jour
        $salesPerDay = (clone $query)
            ->selectRaw('DATE(created_at) as date, SUM(total) as total, COUNT(*) as count')
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        // 👤 ventes par vendeur
        $salesByUser = (clone $query)
            ->with('user') // IMPORTANT
            ->selectRaw('user_id, COUNT(*) as count, SUM(total) as total')
            ->groupBy('user_id')
            ->get();

        return Inertia::render('Stats/StatsIndex', [
            'totalRevenue' => $totalRevenue,
            'totalSales' => $totalSales,
            'salesPerDay' => $salesPerDay,
            'salesByUser' => $salesByUser,
            'filters' => [
                'period' => $request->period
            ]
        ]);
    }


    public function addPayment(Request $request)
    {
        $sale = Sale::findOrFail($request->sale_id);

        if ($sale->shop_id != activeShopId()) {
            abort(403);
        }

        Payment::create([
            'sale_id' => $sale->id,
            'amount' => $request->amount,
            'method' => $request->method
        ]);

        $sale->paid += $request->amount;
        $sale->remaining = $sale->total - $sale->paid;

        if ($sale->remaining <= 0) {
            $sale->payment_status = 'paid';

            foreach ($sale->items as $item) {
                $item->phone->update(['status' => 'sold']);
            }
        } elseif ($sale->paid > 0) {
            $sale->payment_status = 'partial';
        }

        $sale->save();

        logActivity(
            'payment',
            'Paiement ajouté vente ID: ' . $sale->id
        );

        return back();
    }

    public function show(Sale $sale)
    {
        $sale->load(['client', 'items.variant.product']);

        return Inertia::render('Sales/Show', [
            'sale' => $sale
        ]);
    }

    public function debtors()
    {
        $clients = Client::where('shop_id', activeShopId())
            ->withSum(['sales as total_debt' => function ($q) {
                $q->where('remaining_amount', '>', 0);
            }], 'remaining_amount')
            ->having('total_debt', '>', 0)
            ->get();

        return Inertia::render('Sales/Debtors', [
            'clients' => $clients
        ]);
    }

    public function clientDebts(Client $client)
    {
        $sales = $client->sales()
            ->where('remaining_amount', '>', 0)
            ->get();

        return Inertia::render('Sales/ClientDebts', [
            'client' => $client,
            'sales' => $sales
        ]);
    }

    public function leaderboard(Request $request)
    {
        $shopId = activeShopId();

        $start = now()->startOfMonth();
        $end = now()->endOfMonth();

        // ventes par vendeur
        $leaders = \App\Models\Sale::with('user')
            ->where('shop_id', $shopId)
            ->whereBetween('created_at', [$start, $end])
            ->selectRaw('user_id, SUM(total) as total, COUNT(*) as count')
            ->groupBy('user_id')
            ->get();

        // enrichissement avec objectifs
        $leaders = $leaders->map(function ($item) {
            $target = $item->user->monthly_target ?? 0;

            $progress = $target > 0
                ? round(($item->total / $target) * 100, 1)
                : 0;

            return [
                'user' => $item->user,
                'total' => $item->total,
                'count' => $item->count,
                'target' => $target,
                'progress' => $progress,
            ];
        });

        // tri classement
        $leaders = $leaders->sortByDesc('total')->values();

        return \Inertia\Inertia::render('Stats/Leaderboard', [
            'leaders' => $leaders
        ]);
    }
}
