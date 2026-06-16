<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Phone;
use App\Models\ProductVariant;
use App\Models\PhoneMovement;
use App\Models\Arrival;
use App\Models\Repair;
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

    public function create(Request $request)
    {
        $variants = ProductVariant::with('product')
            ->whereHas('product.category', function ($q) {
                $q->where('is_serialized', true);
            })
            ->get();

        $arrivals = Arrival::where(
            'shop_id',
            activeShopId()
        )
            ->latest()
            ->get();

        return Inertia::render('Phones/CreatePhone', [
            'variants' => $variants,
            'arrivals' => $arrivals,
            'arrivalId' => $request->arrival,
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

        $phone = Phone::create([
            'variant_id' => $request->variant_id,
            'arrival_id' => $request->arrival_id,
            'imei' => $request->imei,
            'reference_code' => $request->reference_code,
            'condition' => $request->condition,
            'purchase_price' => $request->purchase_price,
            'sale_price' => $request->sale_price,
            'shop_id' => $shopId //  IMPORTANT
        ]);

        \App\Models\PhoneMovement::create([
            'phone_id' => $phone->id,
            'user_id' => auth()->id(),
            'type' => 'arrival',
            'reason' => 'Nouvel arrivage',
        ]);

        if ($request->arrival_id) {
            return redirect()->route(
                'arrivals.show',
                $request->arrival_id
            );
        }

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

    public function sendToRepair(
        Request $request,
        Phone $phone
    ) {

        $alreadyOpen = Repair::where('phone_id', $phone->id)
            ->whereNotIn('status', ['done', 'delivered'])
            ->exists();

        if ($alreadyOpen) {
            return back()->withErrors([
                'phone' => 'Une réparation est déjà en cours sur ce téléphone.'
            ]);
        }

        $request->validate([

            'type' =>
            'required|in:stock_defect,stock_repair',

            'issue' =>
            'required|string|max:500',

            'price' =>
            'nullable|numeric|min:0',
        ]);

        /*
    |--------------------------------------------------------------------------
    | VERIFICATIONS METIER
    |--------------------------------------------------------------------------
    */

        // SAV CLIENT
        if (
            $request->type === 'stock_repair'
            &&
            $phone->status !== 'sold'
        ) {
            return back()->withErrors([
                'type' =>
                'Ce téléphone doit être vendu pour être traité en SAV.'
            ]);
        }

        // TELEPHONE DU STOCK
        if (
            $request->type === 'stock_defect'
            &&
            !in_array(
                $phone->status,
                ['in_stock', 'reserved']
            )
        ) {
            return back()->withErrors([
                'type' =>
                'Ce téléphone ne peut pas être envoyé en réparation.'
            ]);
        }

        /*
    |--------------------------------------------------------------------------
    | CREATION REPARATION
    |--------------------------------------------------------------------------
    */

        Repair::create([

            'phone_id' =>
            $phone->id,

            'type' =>
            $request->type,

            'shop_id' =>
            activeShopId(),

            'device' =>
            $phone->variant->product->brand .
                ' ' .
                $phone->variant->model,

            'problem' =>
            $request->issue,

            'price' =>
            $request->price ?? 0,

            'status' =>
            'pending',
        ]);

        /*
    |--------------------------------------------------------------------------
    | MISE A JOUR TELEPHONE
    |--------------------------------------------------------------------------
    */

        // Seulement pour les téléphones du stock
        if ($request->type === 'stock_defect') {

            $phone->update([
                'status' => 'repair'
            ]);
        }

        /*
    |--------------------------------------------------------------------------
    | HISTORIQUE
    |--------------------------------------------------------------------------
    */

        PhoneMovement::create([

            'phone_id' =>
            $phone->id,

            'user_id' =>
            auth()->id(),

            'type' =>
            'repair',

            'reason' =>
            $request->issue,
        ]);

        logActivity(
            'repair_created',
            'Téléphone envoyé en réparation : IMEI ' . $phone->imei
        );

        return back()->with(
            'success',
            'Téléphone envoyé en réparation.'
        );
    }



    public function show(Phone $phone)
    {
        $phone->load([
            'variant.product',
            'arrival',
            'movements.user',
            'saleItem.sale.client',
            'demarchages',
            'repairs' => function ($q) {
                $q->whereNotIn(
                    'status',
                    ['done', 'delivered']
                );
            }
        ]);

        $hasOpenRepair =
            $phone->repairs->isNotEmpty();

        $isOut = $phone->demarchages()
            ->where('status', 'out')
            ->exists();

        return Inertia::render('Phones/Show', [
            'phone' => $phone,
            'isOut' => $isOut,
            'hasOpenRepair' => $hasOpenRepair,
        ]);
    }
}
