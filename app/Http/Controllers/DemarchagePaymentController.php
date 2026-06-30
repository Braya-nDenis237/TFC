<?php

namespace App\Http\Controllers;

use App\Models\Demarchage;
use App\Models\DemarchagePayment;
use Illuminate\Http\Request;

class DemarchagePaymentController extends Controller
{
    public function store(Request $request, Demarchage $demarchage)
    {
        $request->validate([
            'amount' => ['required', 'numeric', 'min:1'],
            'payment_method' => ['required'],
            'reference' => ['nullable', 'string'],
            'notes' => ['nullable', 'string'],
        ]);

        $payment = DemarchagePayment::create([
            'demarchage_id' => $demarchage->id,

            'amount' => $request->amount,

            'payment_method' => $request->payment_method,

            'reference' => $request->reference,

            'notes' => $request->notes,

            'payment_date' => now(),

            'user_id' => auth()->id(),
        ]);

        /*
        |--------------------------------------------------------------------------
        | Compatibilité temporaire
        |--------------------------------------------------------------------------
        */

        $demarchage->increment(
            'received_amount',
            $payment->amount
        );

        /*
        |--------------------------------------------------------------------------
        | Statut
        |--------------------------------------------------------------------------
        */

        $demarchage->refresh();

        if (
            $demarchage->received_amount >=
            $demarchage->expected_amount
        ) {
            $demarchage->update([
                'status' => 'sold',
            ]);
        } else {
            $demarchage->update([
                'status' => 'partial',
            ]);
        }

        return back()->with(
            'success',
            'Paiement enregistré.'
        );
    }
}