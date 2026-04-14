<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Stock;
use App\Models\StockMovement;
use Inertia\Inertia;
use App\Models\ProductVariant;
// use Illuminate\Support\Facades\DB;

class StockController extends Controller
{


    public function index()
    {
        $shopId = activeShopId();

        $variants = ProductVariant::whereHas('product.category', function ($q) {
            $q->where('is_serialized', false);
        })
            ->with(['product.category', 'stock' => function ($q) use ($shopId) {
                $q->where('shop_id', $shopId);
            }])
            ->get();

        return Inertia::render('Stock/StockIndex', [
            'variants' => $variants
        ]);
    }


    public function addStock(Request $request)
    {
        $shopId = activeShopId();

        $stock = Stock::firstOrCreate([
            'variant_id' => $request->variant_id,
            'shop_id' => $shopId
        ]);

        $stock->quantity += $request->quantity;
        $stock->save();

        StockMovement::create([
            'variant_id' => $request->variant_id,
            'type' => 'in',
            'quantity' => $request->quantity,
            'reason' => 'achat',
            'user_id' => auth()->id()
        ]);
        logActivity(
            'stock_update',
            'Stock modifié variant ID: ' . $request->variant_id
        );
        return back();
    }


    public function removeStock(Request $request)
    {
        $shopId = activeShopId();

        $stock = Stock::where('variant_id', $request->variant_id)
            ->where('shop_id', $shopId)
            ->firstOrFail();

        if ($stock->quantity < $request->quantity) {
            return back()->with('error', 'Stock insuffisant');
        }

        $stock->quantity -= $request->quantity;
        $stock->save();

        StockMovement::create([
            'variant_id' => $request->variant_id,
            'type' => 'out',
            'quantity' => $request->quantity,
            'reason' => 'vente',
            'user_id' => auth()->id()
        ]);

        logActivity(
            'stock_update',
            'Stock modifié variant ID: ' . $request->variant_id
        );

        return back();
    }

    public function adjustStock(Request $request)
    {
        $shopId = activeShopId();

        $stock = Stock::where('variant_id', $request->variant_id)
            ->where('shop_id', $shopId)
            ->firstOrFail();

        $oldQty = $stock->quantity;
        $newQty = $request->quantity;

        $difference = $newQty - $oldQty;

        $stock->quantity = $newQty;
        $stock->save();

        StockMovement::create([
            'variant_id' => $request->variant_id,
            'type' => $difference > 0 ? 'in' : 'out',
            'quantity' => abs($difference),
            'reason' => 'inventaire',
            'user_id' => auth()->id()
        ]);
        logActivity(
            'stock_update',
            'Stock modifié variant ID: ' . $request->variant_id
        );

        return back();
    }


    public function dashboard()
    {
        // $shopId = activeShopId();

        // $lowStock = Stock::with('variant.product')
        //     ->where('shop_id', $shopId)
        //     ->whereColumn('quantity', '<=', 'min_stock')
        //     ->get();
        $lowStock = \App\Models\Stock::with('variant.product')
            ->whereColumn('quantity', '<=', 'min_stock')
            ->get();

        // $topProducts = ProductVariant::with('product')
        //     ->withCount(['movements as sales_count' => function ($q) {
        //         $q->where('reason', 'vente');
        //     }])
        //     ->orderByDesc('sales_count')
        //     ->take(5)
        //     ->get();
        $topProducts = \App\Models\SaleItem::select('variant_id')
            ->selectRaw('COUNT(*) as sales_count')
            ->groupBy('variant_id')
            ->orderByDesc('sales_count')
            ->with('variant.product')
            ->limit(5)
            ->get();

        // $unsoldProducts = ProductVariant::whereDoesntHave('movements', function ($q) {
        //     $q->where('reason', 'vente');
        // })->get();
        $soldVariantIds = \App\Models\SaleItem::pluck('variant_id');

        $unsoldProducts = \App\Models\ProductVariant::with('product')
            ->whereNotIn('id', $soldVariantIds)
            ->get();

        return Inertia::render('Stock/StockDashboard', [
            'lowStock' => $lowStock ?? [],
            'topProducts' => $topProducts ?? [],
            'unsoldProducts' => $unsoldProducts ?? [],
        ]);
    }

    public function suggestions()
    {
        // $shopId = activeShopId();

        // $variants = ProductVariant::with(['stock' => function ($q) use ($shopId) {
        //     $q->where('shop_id', $shopId);
        // }, 'product'])->get();
        $topProducts = \App\Models\SaleItem::select('variant_id')
            ->selectRaw('COUNT(*) as sales_count')
            ->groupBy('variant_id')
            ->orderByDesc('sales_count')
            ->with('variant.product')
            ->limit(5)
            ->get();

        // $suggestions = [];

        // foreach ($variants as $v) {

        //     $sold = StockMovement::where('variant_id', $v->id)
        //         ->where('reason', 'vente')
        //         ->sum('quantity');

        //     $current = $v->stock->quantity ?? 0;
        //     $min = $v->stock->min_stock ?? 5;

        //     if ($current <= $min) {

        //         $suggestions[] = [
        //             'product' => $v->product->brand . " " . $v->model,
        //             'current' => $current,
        //             'sold' => $sold,
        //             'suggested' => max($sold - $current, 5)
        //         ];
        //     }
        // }
        $suggestions = [];

        foreach ($topProducts as $item) {

            $stock = \App\Models\Stock::where('variant_id', $item->variant_id)->first();

            if (!$stock) continue;

            $current = $stock->quantity;
            $sold = $item->sales_count;

            // LOGIQUE INTELLIGENTE
            $suggested = max(0, ($sold * 2) - $current);

            if ($suggested > 0) {
                $suggestions[] = [
                    'product' => $item->variant->product->brand . ' ' . $item->variant->model,
                    'current' => $current,
                    'sold' => $sold,
                    'suggested' => $suggested,
                ];
            }
        }

        return Inertia::render('Stock/Suggestions', [
            'suggestions' => $suggestions ?? []
        ]);
    }
}
