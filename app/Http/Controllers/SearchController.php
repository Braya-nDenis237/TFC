<?php

namespace App\Http\Controllers;

// use App\Models\Client;
use App\Models\Phone;
use App\Models\Product;
use App\Models\Repair;
use App\Models\Sale;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function search(Request $request)
    {
        try {
            // dd($request->all());
            $shopId = activeShopId();

            if (!$shopId) {
                return response()->json([
                    [
                        'icon' => 'alert',
                        'type' => 'Information',
                        'title' => 'Sélectionnez une boutique',
                        'subtitle' => 'Aucune boutique active',
                        'link' => '/dashboard',
                    ]
                ]);
            }

            $search = trim($request->search);

            if (!$search) {
                return response()->json([]);
            }

            $results = [];

            /*
    |--------------------------------------------------------------------------
    | TELEPHONES
    |--------------------------------------------------------------------------
    */

            Phone::with('variant.product')
                ->where('shop_id', $shopId)
                ->where(function ($q) use ($search) {
                    $q->where('imei', 'like', "%{$search}%")
                        ->orWhere('reference_code', 'like', "%{$search}%");
                })
                ->orWhereHas('variant', function ($q) use ($search) {

                    $q->where('model', 'like', "%{$search}%");
                })
                ->limit(5)
                ->get()
                ->each(function ($phone) use (&$results) {

                    $results[] = [
                        'icon' => 'phone',
                        'type' => 'Téléphone',
                        'title' =>
                        $phone->variant?->product?->brand .
                            ' ' .
                            $phone->variant?->model,
                        'subtitle' => $phone->imei,
                        'link' => "/phones/{$phone->id}",
                    ];
                });

            /*
    |--------------------------------------------------------------------------
    | PRODUITS
    |--------------------------------------------------------------------------
    */

            Product::where('shop_id', $shopId)
                ->where('brand', 'like', "%{$search}%")
                ->limit(5)
                ->get()
                ->each(function ($product) use (&$results) {

                    $results[] = [
                        'icon' => 'package',
                        'type' => 'Produit',
                        'title' => $product->brand,
                        'subtitle' => 'Produit',
                        'link' => '/products',
                    ];
                });

            /*
    |--------------------------------------------------------------------------
    | REPARATIONS
    |--------------------------------------------------------------------------
    */

            Repair::where('shop_id', $shopId)
                ->where(function ($q) use ($search) {
                    $q->where('client_name', 'like', "%{$search}%")
                        ->orWhere('problem', 'like', "%{$search}%")
                        ->orWhere('device', 'like', "%{$search}%");
                })
                ->limit(5)
                ->get()
                ->each(function ($repair) use (&$results) {

                    $results[] = [
                        'icon' => 'wrench',
                        'type' => 'Réparation',
                        'title' =>
                        $repair->client_name
                            ?: $repair->device,
                        'subtitle' => $repair->problem,
                        'link' => '/repairs',
                    ];
                });

            /*
    |--------------------------------------------------------------------------
    | FACTURES
    |--------------------------------------------------------------------------
    */

            Sale::where('shop_id', $shopId)
                ->where(function ($q) use ($search) {

                    $q->where('invoice_number', 'like', "%{$search}%")
                        ->orWhere('client_name', 'like', "%{$search}%");
                })
                ->limit(5)
                ->get()
                ->each(function ($sale) use (&$results) {

                    $results[] = [
                        'icon' => 'receipt',
                        'type' => 'Facture',
                        'title' => 'Facture #' . $sale->id,
                        'subtitle' =>
                        number_format($sale->total, 0, ',', ' ')
                            . ' FCFA',
                        'link' => '/sales',
                    ];
                });

            $results = collect($results)
                ->sortBy('type')
                ->values();

            return response()->json(
                $results->take(20)
            );
        } catch (\Exception $e) {
            return response()->json([
                'error' => $e->getMessage(),
                'line' => $e->getLine(),
            ], 500);
        }
    }
}
