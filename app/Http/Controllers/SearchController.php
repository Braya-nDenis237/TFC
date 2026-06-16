<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Phone;
use App\Models\Product;
use App\Models\Repair;
use App\Models\Sale;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function search(Request $request)
    {
        $shopId = activeShopId();

        $search = $request->search;

        if (!$search) {
            return response()->json([]);
        }

        $results = [];

        /*
        |--------------------------------------------------------------------------
        |  TELEPHONES
        |--------------------------------------------------------------------------
        */

        $phones = Phone::with('variant.product')
            ->where('shop_id', $shopId)
            ->where(function ($query) use ($search) {

                $query->where('imei', 'like', "%$search%")
                    ->orWhere('reference_code', 'like', "%$search%");

            })
            ->limit(5)
            ->get();

        foreach ($phones as $phone) {

            $results[] = [
                'title' => $phone->variant?->product?->brand . ' ' . $phone->variant?->model,
                'subtitle' => $phone->imei,
                'type' => 'Téléphone',
                'link' => '/phones'
            ];
        }

        /*
        |--------------------------------------------------------------------------
        |  CLIENTS
        |--------------------------------------------------------------------------
        */

        $clients = Client::where('shop_id', $shopId)
            ->where(function ($query) use ($search) {

                $query->where('name', 'like', "%$search%")
                    ->orWhere('phone', 'like', "%$search%");

            })
            ->limit(5)
            ->get();

        foreach ($clients as $client) {

            $results[] = [
                'title' => $client->name,
                'subtitle' => $client->phone,
                'type' => 'Client',
                'link' => '/clients'
            ];
        }

        /*
        |--------------------------------------------------------------------------
        |  REPARATIONS
        |--------------------------------------------------------------------------
        */

        $repairs = Repair::where('shop_id', $shopId)
            ->where('issue', 'like', "%$search%")
            ->limit(5)
            ->get();

        foreach ($repairs as $repair) {

            $results[] = [
                'title' => $repair->client_name,
                'subtitle' => $repair->issue,
                'type' => 'Réparation',
                'link' => '/repairs'
            ];
        }

        /*
        |--------------------------------------------------------------------------
        |  FACTURES
        |--------------------------------------------------------------------------
        */

        $sales = Sale::where('shop_id', $shopId)
            ->where('id', 'like', "%$search%")
            ->limit(5)
            ->get();

        foreach ($sales as $sale) {

            $results[] = [
                'title' => 'Facture #' . $sale->id,
                'subtitle' => $sale->client_name,
                'type' => 'Facture',
                'link' => '/invoices'
            ];
        }

        return response()->json($results);
    }
}