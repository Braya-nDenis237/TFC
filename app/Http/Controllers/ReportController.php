<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Sale;
use App\Models\Repair;
use App\Models\Client;
use App\Models\Phone;
use App\Models\Demarchage;
use App\Models\Arrival;
use App\Models\ProductVariant;
use App\Models\SaleItem;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;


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

        // Téléphones vendus aujourd'hui
        $todayPhonesSold = SaleItem::whereHas('sale', function ($q) use ($shopId) {
            $q->where('shop_id', $shopId)
                ->whereDate('created_at', today());
        })
            ->whereNotNull('phone_id')
            ->count();

        // Accessoires vendus aujourd'hui
        $todayAccessoriesSold = SaleItem::whereHas('sale', function ($q) use ($shopId) {
            $q->where('shop_id', $shopId)
                ->whereDate('created_at', today());
        })
            ->whereNotNull('variant_id')
            ->sum('quantity');

        // Sorties démarcheurs du jour
        $todayDemarchages = Demarchage::whereDate('created_at', today())
            ->count();

        $demarchageSummary = Demarchage::with('phoneDevice.variant.product')
            ->get()
            ->groupBy('name')
            ->map(function ($items, $name) {

                return [

                    'name' => $name,

                    'phone_number' =>
                    $items->first()->phone_number ??
                        $items->first()->phone,

                    'phones_count' =>
                    $items->count(),

                    'expected' =>
                    $items->sum('expected_amount'),

                    'received' =>
                    $items->sum('received_amount'),

                    'remaining' =>
                    $items->sum('expected_amount')
                        -
                        $items->sum('received_amount'),

                    'phones' =>
                    $items->map(function ($d) {

                        return [

                            'brand' =>
                            $d->phoneDevice?->variant?->product?->brand,

                            'model' =>
                            $d->phoneDevice?->variant?->model,

                            'imei' =>
                            $d->phoneDevice?->imei,

                            'status' =>
                            $d->status,

                            'expected' =>
                            $d->expected_amount,

                            'received' =>
                            $d->received_amount,

                        ];
                    }),
                ];
            })
            ->values();

        $inventoryReport = ProductVariant::with([
            'product',
            'phones'
        ])
            ->get()
            ->map(function ($variant) {

                return [

                    'model' =>
                    $variant->product->brand .
                        ' ' .
                        $variant->model,

                    'stock' => $variant->phones
                        ->where('status', 'in_stock')
                        ->count(),

                    'sold' => $variant->phones
                        ->where('status', 'sold')
                        ->count(),

                    'reserved' => $variant->phones
                        ->where('status', 'reserved')
                        ->count(),

                    'repair' => $variant->phones
                        ->where('status', 'repair')
                        ->count(),
                ];
            });

        $arrivals = Arrival::withCount('phones')
            ->latest()
            ->take(20)
            ->get();

        $stockByModel = ProductVariant::with([
            'product',
            'phones'
        ])
            ->get()
            ->map(function ($variant) {

                $phones = $variant->phones;

                return [

                    'brand' =>
                    $variant->product?->brand,

                    'model' =>
                    $variant->model,

                    'storage' =>
                    $variant->storage,

                    'stock' =>
                    $phones
                        ->where('status', 'in_stock')
                        ->count(),

                    'sold' =>
                    $phones
                        ->where('status', 'sold')
                        ->count(),

                    'reserved' =>
                    $phones
                        ->where('status', 'reserved')
                        ->count(),

                    'repair' =>
                    $phones
                        ->where('status', 'repair')
                        ->count(),

                    'total' =>
                    $phones->count(),

                    'demarchage' =>
                    $phones
                        ->where(
                            'status',
                            'demarchage'
                        )
                        ->count(),
                ];
            });

        $arrivalsReport = Arrival::with([
            'phones.variant.product'
        ])
            ->latest()
            ->get()
            ->map(function ($arrival) {

                $phones = $arrival->phones;

                return [

                    'reference' =>
                    $arrival->reference,

                    'supplier' =>
                    $arrival->supplier,

                    'date' =>
                    $arrival->arrival_date,

                    'total_phones' =>
                    $phones->count(),

                    'sold' =>
                    $phones
                        ->where('status', 'sold')
                        ->count(),

                    'stock' =>
                    $phones
                        ->where('status', 'in_stock')
                        ->count(),

                    'demarchage' =>
                    $phones
                        ->where('status', 'demarchage')
                        ->count(),

                    'reserved' =>
                    $phones
                        ->where('status', 'reserved')
                        ->count(),

                    'purchase_value' =>
                    $phones->sum('purchase_price'),

                    'sale_value' =>
                    $phones->sum('sale_price'),
                ];
            });

        $repairs = Repair::with([
            'phone.variant.product'
        ])
            ->where('shop_id', activeShopId())
            ->latest()
            ->get();

        $repairSummary = [

            'total' =>
            $repairs->count(),

            'pending' =>
            $repairs->where(
                'status',
                'pending'
            )->count(),

            'in_progress' =>
            $repairs->where(
                'status',
                'in_progress'
            )->count(),

            'done' =>
            $repairs->where(
                'status',
                'done'
            )->count(),

            'delivered' =>
            $repairs->where(
                'status',
                'delivered'
            )->count(),

            'amount' =>
            $repairs->sum('price'),

            'stock_defect' =>
            $repairs->where(
                'type',
                'stock_defect'
            )->count(),

            'stock_repair' =>
            $repairs->where(
                'type',
                'stock_repair'
            )->count(),

            'customer_repair' =>
            $repairs->where(
                'type',
                'customer_repair'
            )->count(),
        ];

        return Inertia::render('Reports/ReportsIndex', [
            'salesTotal' => $salesTotal,
            'repairsTotal' => $repairsTotal,
            'todaySales' => $todaySales,
            'todayRepairs' => $todayRepairs,
            'todayPhonesSold' => $todayPhonesSold,
            'todayAccessoriesSold' => $todayAccessoriesSold,
            'todayDemarchages' => $todayDemarchages,
            'salesCount' => Sale::where('shop_id', $shopId)->count(),
            'repairsCount' => Repair::where('shop_id', $shopId)->count(),
            'clientsCount' => Client::where('shop_id', $shopId)->count(),
            'demarchageSummary' => $demarchageSummary,
            'inventoryReport' => $inventoryReport,
            'arrivals' => $arrivals,
            'stockByModel' => $stockByModel,
            'arrivalsReport' => $arrivalsReport,
            'repairSummary' => $repairSummary,
            'repairs' => $repairs,
        ]);
    }

    public function shopsComparison(Request $request)
    {
        $start = Carbon::now()->startOfMonth();
        $end = Carbon::now()->endOfMonth();

        //  filtre période
        if ($request->period === 'today') {
            $start = Carbon::today();
            $end = Carbon::today()->endOfDay();
        }

        if ($request->period === 'week') {
            $start = Carbon::now()->startOfWeek();
            $end = Carbon::now()->endOfWeek();
        }

        //  agrégats par boutique
        $shops = \App\Models\Shop::withCount([
            'sales as total_sales' => function ($q) use ($start, $end) {
                $q->whereBetween('created_at', [$start, $end]);
            }
        ])
            ->withSum([
                'sales as revenue' => function ($q) use ($start, $end) {
                    $q->whereBetween('created_at', [$start, $end]);
                }
            ], 'total')
            ->get();

        //  profit (via sale_items)
        $shops = $shops->map(function ($shop) use ($start, $end) {

            $profit = \App\Models\SaleItem::whereHas('sale', function ($q) use ($shop, $start, $end) {
                $q->where('shop_id', $shop->id)
                    ->whereBetween('created_at', [$start, $end]);
            })->selectRaw('SUM(price - purchase_price) as profit')
                ->value('profit') ?? 0;

            return [
                'id' => $shop->id,
                'name' => $shop->name,
                'revenue' => $shop->revenue ?? 0,
                'sales' => $shop->total_sales ?? 0,
                'profit' => $profit,
            ];
        });

        //  tri classement
        $shops = collect($shops)->sortByDesc('revenue')->values();

        return \Inertia\Inertia::render('Stats/ShopsComparison', [
            'shops' => $shops,
            'filters' => [
                'period' => $request->period
            ]
        ]);
    }

    public function exportDaily()
    {
        $shopId = activeShopId();

        $filename =
            'rapport_journalier_' .
            now()->format('Y-m-d') .
            '.csv';

        $headers = [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' =>
            "attachment; filename=\"$filename\"",
        ];

        $callback = function () use ($shopId) {

            $file = fopen('php://output', 'w');

            fprintf(
                $file,
                chr(0xEF) . chr(0xBB) . chr(0xBF)
            );

            fputcsv($file, [
                'RAPPORT JOURNALIER',
                now()->format('d/m/Y')
            ], ';');

            fputcsv($file, [], ';');

            // RESUME
            fputcsv($file, [
                'Résumé'
            ], ';');

            $salesToday = Sale::where(
                'shop_id',
                $shopId
            )
                ->whereDate('created_at', today())
                ->sum('total');

            $phonesSold = Phone::where(
                'shop_id',
                $shopId
            )
                ->where('status', 'sold')
                ->count();

            $phonesStock = Phone::where(
                'shop_id',
                $shopId
            )
                ->where('status', 'in_stock')
                ->count();

            fputcsv($file, [
                'Ventes du jour',
                $salesToday
            ], ';');

            fputcsv($file, [
                'Téléphones vendus',
                $phonesSold
            ], ';');

            fputcsv($file, [
                'Téléphones en stock',
                $phonesStock
            ], ';');

            fputcsv($file, [], ';');

            // TELEPHONES
            fputcsv($file, [
                'TELEPHONES'
            ], ';');

            fputcsv($file, [
                'Marque',
                'Modèle',
                'IMEI',
                'Etat',
                'Statut',
                'Prix Achat',
                'Prix Vente'
            ], ';');

            $phones = Phone::with(
                'variant.product'
            )
                ->where('shop_id', $shopId)
                ->get();

            foreach ($phones as $phone) {

                fputcsv($file, [

                    $phone->variant?->product?->brand,

                    $phone->variant?->model,

                    $phone->imei,

                    $phone->condition,

                    $phone->status,

                    $phone->purchase_price,

                    $phone->sale_price,

                ], ';');
            }

            fclose($file);
        };

        return response()->stream(
            $callback,
            200,
            $headers
        );
    }

    public function exportInventory()
    {
        $shopId = activeShopId();

        $filename =
            'inventaire_' .
            now()->format('Y-m-d') .
            '.csv';

        $headers = [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' =>
            "attachment; filename=\"$filename\"",
        ];

        $callback = function () use ($shopId) {

            $file = fopen('php://output', 'w');

            fprintf(
                $file,
                chr(0xEF) . chr(0xBB) . chr(0xBF)
            );

            fputcsv($file, [
                'Marque',
                'Modele',
                'Capacite',
                'Stock',
                'Vendus',
                'Demarchage',
                'Reserves',
                'Reparation',
                'Total'
            ], ';');

            $variants = ProductVariant::with([
                'product',
                'phones'
            ])->get();

            foreach ($variants as $variant) {

                $phones =
                    $variant->phones;

                $demarchage =
                    $phones
                    ->where(
                        'status',
                        'demarchage'
                    )
                    ->count();

                fputcsv($file, [

                    $variant->product?->brand,

                    $variant->model,

                    $variant->storage,

                    $phones
                        ->where(
                            'status',
                            'in_stock'
                        )
                        ->count(),

                    $phones
                        ->where(
                            'status',
                            'sold'
                        )
                        ->count(),

                    $demarchage,

                    $phones
                        ->where(
                            'status',
                            'reserved'
                        )
                        ->count(),

                    $phones
                        ->where(
                            'status',
                            'repair'
                        )
                        ->count(),

                    $phones->count()

                ], ';');
            }

            fclose($file);
        };

        return response()->stream(
            $callback,
            200,
            $headers
        );
    }

    public function exportDemarchages()
    {
        $handle = fopen('php://temp', 'r+');

        fputcsv($handle, [
            'Demarcheur',
            'Telephone',
            'Modele',
            'IMEI',
            'Statut',
            'Attendu',
            'Recu',
            'Reste'
        ], ';');

        $demarchages = Demarchage::with(
            'phoneDevice.variant.product'
        )->get();

        foreach ($demarchages as $d) {

            $brand = $d->phoneDevice?->variant?->product?->brand;
            $model = $d->phoneDevice?->variant?->model;

            fputcsv($handle, [
                $d->name,
                $d->phone,
                trim($brand . ' ' . $model),
                $d->phoneDevice?->imei,
                $d->status,
                $d->expected_amount,
                $d->received_amount,
                $d->expected_amount - $d->received_amount,
            ], ';');
        }

        rewind($handle);

        return response(stream_get_contents($handle))
            ->header('Content-Type', 'text/csv')
            ->header(
                'Content-Disposition',
                'attachment; filename="rapport_demarchages.csv"'
            );
    }

    public function exportArrivals()
    {
        $handle = fopen('php://temp', 'r+');

        fputcsv($handle, [
            'Reference',
            'Date',
            'Fournisseur',
            'Nombre telephones'
        ], ';');

        $arrivals = Arrival::withCount('phones')->get();

        foreach ($arrivals as $arrival) {

            fputcsv($handle, [
                $arrival->reference,
                $arrival->arrival_date,
                $arrival->supplier,
                $arrival->phones_count,
            ], ';');
        }

        rewind($handle);

        return response(stream_get_contents($handle))
            ->header('Content-Type', 'text/csv')
            ->header(
                'Content-Disposition',
                'attachment; filename="rapport_arrivages.csv"'
            );
    }
    public function exportRepairs()
    {
        $repairs = Repair::with([
            'phone.variant.product'
        ])
            ->where('shop_id', activeShopId())
            ->latest()
            ->get();

        $filename = 'rapport_reparations.csv';

        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => "attachment; filename=$filename",
        ];

        $callback = function () use ($repairs) {

            $file = fopen('php://output', 'w');

            fputcsv($file, [
                'Date',
                'Type',
                'Appareil',
                'IMEI',
                'Probleme',
                'Prix',
                'Statut',
            ]);

            foreach ($repairs as $repair) {

                fputcsv($file, [

                    $repair->created_at->format('d/m/Y'),

                    match ($repair->type) {
                        'stock_defect' => 'Défectueux arrivée',
                        'stock_repair' => 'SAV client',
                        'customer_repair' => 'Client externe',
                        default => $repair->type,
                    },

                    $repair->device,

                    $repair->phone?->imei ?? '-',

                    $repair->problem,

                    $repair->price,

                    match ($repair->status) {
                        'pending' => 'En attente',
                        'in_progress' => 'En réparation',
                        'done' => 'Terminée',
                        'delivered' => 'Livrée',
                        default => $repair->status,
                    },
                ]);
            }

            fclose($file);
        };

        return response()->stream(
            $callback,
            200,
            $headers
        );
    }
}
