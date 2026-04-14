<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Phone;
use App\Models\ProductVariant;
use Inertia\Inertia;

class PhoneController extends Controller
{

    public function index(Request $request)
    {
        $shopId = activeShopId();

        $query = Phone::with('variant.product')
            ->where('shop_id', $shopId);

        if ($request->search) {
            $query->where(function ($q) use ($request) {
                $q->where('imei', 'like', '%' . $request->search . '%')
                    ->orWhere('reference_code', 'like', '%' . $request->search . '%');
            });
        }

        $phones = $query->get();

        return Inertia::render('Phones/PhonesIndex', [
            'phones' => $phones,
            'filters' => $request->only('search')
        ]);
    }

    public function create()
    {

        $variants = ProductVariant::with('product')->get();

        return Inertia::render('Phones/CreatePhone', [
            'variants' => $variants
        ]);
    }

    public function store(Request $request)
    {
        $shopId = activeShopId();

        $request->validate([
            'imei' => 'required|digits:15|unique:phones'
        ]);
        $request->validate([
            'variant_id' => 'required|exists:product_variants,id'
        ]);

        Phone::create([
            'variant_id' => $request->variant_id,
            'imei' => $request->imei,
            'reference_code' => $request->reference_code,
            'condition' => $request->condition,
            'purchase_price' => $request->purchase_price,
            'sale_price' => $request->sale_price,
            'shop_id' => $shopId //  IMPORTANT
        ]);

        return redirect()->route('phones.index');
    }

    public function search(Request $request)
    {
        $shopId = activeShopId();

        $request->validate([
            'search' => 'required'
        ]);

        $phone = Phone::with('variant.product')
            ->where('shop_id', $shopId)
            ->where(function ($query) use ($request) {
                $query->where('imei', $request->search)
                    ->orWhere('reference_code', $request->search);
            })
            ->where('status', 'in_stock')
            ->whereNotNull('variant_id')
            ->first();

        return response()->json($phone);
    }
}
