<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Demarchage;
use App\Models\Phone;
use App\Models\PhoneMovement;
use Inertia\Inertia;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\AccessoryDemarchage;

class DemarchageController extends Controller
{
    public function index()
    {
        return Inertia::render(
            'Demarchages/Index',
            [
                'phoneDemarchages' =>
                Demarchage::with(
                    'phoneDevice.variant.product'
                )
                    ->whereIn(
                        'status',
                        ['out', 'partial']
                    )
                    ->get(),

                'accessoryDemarchages' =>
                AccessoryDemarchage::with(
                    'variant.product'
                )
                    ->where(
                        'status',
                        'out'
                    )
                    ->get(),
            ]
        );
    }
    public function store(Request $request)
    {
        $request->validate([
            'phone_id' => 'required',
            'name' => 'required',
            'phone' => 'required',
            'expected_amount' => 'required|numeric',
        ]);

        $phone = Phone::findOrFail($request->phone_id);

        Demarchage::create([
            'phone_id' => $phone->id,
            'name' => $request->name,
            'phone' => $request->phone,
            'expected_amount' => $request->expected_amount,
            'notes' => $request->notes,
            'out_date' => now(),
            'user_id' => auth()->id(),
        ]);

        $phone->update([
            'status' => 'reserved',
        ]);

        PhoneMovement::create([
            'phone_id' => $phone->id,
            'user_id' => auth()->id(),
            'type' => 'demarchage',
            'reason' => 'Sortie démarcheur'
        ]);

        return back();
    }

    public function returnStock(Demarchage $demarchage)
    {
        $demarchage->update([
            'status' => 'returned',
            'return_date' => now(),
        ]);

        $demarchage->phone->update([
            'status' => 'in_stock',
        ]);

        PhoneMovement::create([
            'phone_id' => $demarchage->phone_id,
            'user_id' => auth()->id(),
            'type' => 'return',
            'reason' => 'Retour démarcheur',
        ]);

        return back();
    }

    // public function partialPayment(
    //     Request $request,
    //     Demarchage $demarchage
    // ) {
    //     $demarchage->received_amount +=
    //         $request->amount;

    //     $demarchage->status = 'partial';

    //     $demarchage->save();

    //     return back();
    // }

    public function confirmSale(
        Demarchage $demarchage
    ) {
        $phone = $demarchage->phone;

        $sale = Sale::create([
            'total' => $demarchage->expected_amount,
            'paid' => $demarchage->received_amount,
            'remaining' =>
            $demarchage->expected_amount -
                $demarchage->received_amount,

            'payment_status' =>
            $demarchage->received_amount >=
                $demarchage->expected_amount
                ? 'paid'
                : 'partial',

            'invoice_number' =>
            'FAC-' . now()->timestamp,

            'user_id' => auth()->id(),
            'shop_id' => activeShopId(),
        ]);

        SaleItem::create([
            'sale_id' => $sale->id,
            'phone_id' => $phone->id,
            'price' => $demarchage->expected_amount,
            'purchase_price' =>
            $phone->purchase_price,
        ]);

        $phone->update([
            'status' => 'sold',
        ]);

        $demarchage->update([
            'status' => 'sold',
            'return_date' => now(),
        ]);

        PhoneMovement::create([
            'phone_id' => $phone->id,
            'user_id' => auth()->id(),
            'type' => 'sale',
            'reason' => 'Vente démarcheur',
        ]);

        return back();
    }

    public function show(Demarchage $demarchage)
    {
        $demarchage->load([

            'phoneDevice.variant.product',

            'payments.user',

            'user',

        ]);

        $timeline = collect();

        /*
    |--------------------------------------------------------------------------
    | Sortie
    |--------------------------------------------------------------------------
    */

        $timeline->push([

            'type' => 'demarchage',

            'title' => 'Téléphone confié',

            'description' => $demarchage->name,

            'date' => $demarchage->out_date,

        ]);

        /*
    |--------------------------------------------------------------------------
    | Paiements
    |--------------------------------------------------------------------------
    */

        foreach ($demarchage->payments as $payment) {

            $timeline->push([

                'type' => 'payment',

                'title' => 'Paiement',

                'description' => number_format($payment->amount) . ' FCFA',

                'date' => $payment->payment_date,

            ]);
        }

        /*
    |--------------------------------------------------------------------------
    | Vente
    |--------------------------------------------------------------------------
    */

        if ($demarchage->status == "sold") {

            $timeline->push([

                'type' => 'sale',

                'title' => 'Téléphone vendu',

                'description' => 'Vente confirmée',

                'date' => $demarchage->return_date,

            ]);
        }

        /*
    |--------------------------------------------------------------------------
    | Retour
    |--------------------------------------------------------------------------
    */

        if ($demarchage->status == "returned") {

            $timeline->push([

                'type' => 'return',

                'title' => 'Retour Stock',

                'description' => 'Téléphone retourné',

                'date' => $demarchage->return_date,

            ]);
        }

        return response()->json([

            'demarchage' => $demarchage,

            'timeline' => $timeline
                ->sortByDesc('date')
                ->values(),

        ]);
    }
}
