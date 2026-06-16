<?php

namespace App\Http\Controllers;

use App\Models\Phone;
use Inertia\Inertia;
use App\Models\SaleItem;
use App\Models\ProductVariant;

class PhoneInventoryController extends Controller
{
    public function index()
    {
        $shopId = activeShopId();

        $phones = Phone::with([
            'variant.product',
            'arrival'
        ])
            ->where('shop_id', $shopId)
            // ->where('status', 'available')
            ->where('status', 'in_stock')
            ->get();

        $totalPhones = $phones->count();

        $purchaseValue = $phones->sum('purchase_price');

        $saleValue = $phones->sum('sale_price');

        $potentialProfit = $saleValue - $purchaseValue;

        $brands = $phones
            ->groupBy(
                fn($phone) =>
                $phone->variant->product->brand
            )
            ->map(function ($items, $brand) {

                return [
                    'brand' => $brand,
                    'quantity' => $items->count(),
                ];
            })
            ->values();

        $models = $phones
            ->groupBy(function ($phone) {

                return
                    $phone->variant->product->brand .
                    ' ' .
                    $phone->variant->model .
                    ' ' .
                    $phone->variant->storage . 'GB';
            })
            ->map(function ($items, $label) {

                return [
                    'variant_id' => $items->first()->variant_id,
                    'label' => $label,
                    'quantity' => $items->count(),
                ];
            })
            ->sortByDesc('quantity')
            ->values();

        $storages = $phones
            ->groupBy(
                fn($phone) =>
                $phone->variant->storage
            )
            ->map(function ($items, $storage) {

                return [
                    'storage' => $storage . 'GB',
                    'quantity' => $items->count(),
                ];
            })
            ->values();

        $conditions = $phones
            ->groupBy('condition')
            ->map(function ($items, $condition) {

                return [
                    'condition' => $condition,
                    'quantity' => $items->count(),
                ];
            })
            ->values();

        $arrivals = $phones
            ->whereNotNull('arrival_id')
            ->groupBy('arrival_id')
            ->map(function ($items) {

                return [
                    'arrival_id' => $items->first()->arrival_id,
                    'arrival_number' => $items->first()->arrival?->reference,
                    'quantity' => $items->count(),
                ];
            })
            ->values();

        $bestSellers = SaleItem::with([
            'phone.variant.product'
        ])
            ->whereNotNull('phone_id')
            ->get()
            ->groupBy(function ($item) {

                return
                    $item->phone->variant->product->brand .
                    ' ' .
                    $item->phone->variant->model;
            })
            ->map(function ($items, $name) {

                return [
                    'name' => $name,
                    'quantity' => $items->count(),
                ];
            })
            ->sortByDesc('quantity')
            ->take(10)
            ->values();

        $lowStock = $models
            ->filter(fn($item) => $item['quantity'] <= 2)
            ->values();

        $soldPhones = Phone::where(
            'shop_id',
            $shopId
        )
            ->where('status', 'sold')
            ->count();

        $reservedPhones = Phone::where(
            'shop_id',
            $shopId
        )
            ->where('status', 'reserved')
            ->count();

        $mostProfitable = Phone::where('shop_id', $shopId)
            ->where('status', 'sold')
            ->get()
            ->groupBy(function ($phone) {
                return $phone->variant->product->brand .
                    ' ' .
                    $phone->variant->model;
            })
            ->map(function ($phones, $name) {

                $profit = $phones->sum(function ($phone) {
                    return $phone->sale_price - $phone->purchase_price;
                });

                return [
                    'name' => $name,
                    'profit' => $profit,
                ];
            })
            ->sortByDesc('profit')
            ->take(10)
            ->values();

        $deadStock = Phone::with('variant.product')
            ->where('shop_id', $shopId)
            // ->where('status', 'available')
            ->where('status', 'in_stock')
            ->whereDate('created_at', '<=', now()->subDays(30))
            ->get();

        $rotationRate = $totalPhones > 0
            ? round(($soldPhones / ($soldPhones + $totalPhones)) * 100, 1)
            : 0;
        return Inertia::render('PhoneInventory/Index', [
            'totalPhones' => $totalPhones,
            'purchaseValue' => $purchaseValue,
            'saleValue' => $saleValue,
            'potentialProfit' => $potentialProfit,
            'brands' => $brands,
            'models' => $models,
            'storages' => $storages,
            'conditions' => $conditions,
            'arrivals' => $arrivals,
            'bestSellers' => $bestSellers,
            'lowStock' => $lowStock,
            'soldPhones' => $soldPhones,
            'reservedPhones' => $reservedPhones,
            'mostProfitable' => $mostProfitable,
            'deadStock' => $deadStock,
            'rotationRate' => $rotationRate,
        ]);
    }

    public function show(ProductVariant $variant)
    {
        $shopId = activeShopId();

        $phones = Phone::where('variant_id', $variant->id)
            ->where('shop_id', $shopId)
            ->get();

        $stock = $phones
            // ->where('status', 'available')
            ->where('status', 'in_stock')
            ->count();

        $sold = $phones
            ->where('status', 'sold')
            ->count();

        $reserved = $phones
            ->where('status', 'reserved')
            ->count();

        $purchaseAverage = $phones->avg('purchase_price') ?? 0;

        $saleAverage = $phones
            ->where('sale_price', '>', 0)
            ->avg('sale_price') ?? 0;

        $profit = $phones
            ->where('status', 'sold')
            ->sum(function ($phone) {
                return $phone->sale_price - $phone->purchase_price;
            });

        return Inertia::render(
            'PhoneInventory/Show',
            [
                'variant' => $variant->load('product'),

                'stock' => $stock,

                'sold' => $sold,

                'reserved' => $reserved,

                'purchaseAverage' => round($purchaseAverage),

                'saleAverage' => round($saleAverage),

                'profit' => $profit,

                'phones' => $phones,
            ]
        );
    }
}
