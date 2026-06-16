<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Stock;
use App\Models\SaleItem;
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
            'user_id' => auth()->id(),
            'shop_id' => $shopId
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
            'user_id' => auth()->id(),
            'shop_id' => $shopId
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
            'user_id' => auth()->id(),
            'shop_id' => $shopId
        ]);
        logActivity(
            'stock_update',
            'Stock modifié variant ID: ' . $request->variant_id
        );

        return back();
    }


    public function dashboard()
    {

        $shopId = activeShopId();

        $lowStock = Stock::with('variant.product')
            ->where('shop_id', $shopId)
            ->whereColumn('quantity', '<=', 'min_stock')
            ->get();

        $topProducts = SaleItem::whereHas('sale', function ($q) use ($shopId) {
            $q->where('shop_id', $shopId);
        })
            ->select('variant_id')
            ->selectRaw('COUNT(*) as sales_count')
            ->groupBy('variant_id')
            ->orderByDesc('sales_count')
            ->with('variant.product')
            ->limit(5)
            ->get();


        $soldVariantIds = SaleItem::whereHas('sale', function ($q) use ($shopId) {
            $q->where('shop_id', $shopId);
        })->pluck('variant_id');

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

        $topProducts = \App\Models\SaleItem::select('variant_id')
            ->selectRaw('COUNT(*) as sales_count')
            ->groupBy('variant_id')
            ->orderByDesc('sales_count')
            ->with('variant.product')
            ->limit(5)
            ->get();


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
