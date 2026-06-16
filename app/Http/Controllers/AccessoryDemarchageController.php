<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\AccessoryDemarchage;
use App\Models\Stock;
use App\Models\StockMovement;

class AccessoryDemarchageController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'variant_id' => 'required',
            'name' => 'required',
            'phone' => 'required',
            'quantity' => 'required|integer|min:1',
            'expected_amount' => 'required|numeric',
        ]);

        $stock = Stock::where(
            'variant_id',
            $request->variant_id
        )
            ->where(
                'shop_id',
                activeShopId()
            )
            ->first();

        if (!$stock) {
            return back()->withErrors([
                'stock' => 'Stock introuvable'
            ]);
        }

        if (
            $request->quantity >
            $stock->quantity
        ) {
            return back()->withErrors([
                'stock' => 'Stock insuffisant'
            ]);
        }

        $stock->decrement(
            'quantity',
            $request->quantity
        );

        AccessoryDemarchage::create([
            'variant_id' => $request->variant_id,
            'shop_id' => activeShopId(),
            'name' => $request->name,
            'phone' => $request->phone,
            'quantity' => $request->quantity,
            'expected_amount' =>
            $request->expected_amount,
            'notes' => $request->notes,
            'out_date' => now(),
            'user_id' => auth()->id(),
        ]);

        StockMovement::create([
            'variant_id' => $request->variant_id,
            'type' => 'out',
            'quantity' => $request->quantity,
            'reason' => 'démarchage',
            'user_id' => auth()->id(),
        ]);

        return back();
    }

    public function returnStock(
        AccessoryDemarchage $demarchage
    ) {
        $stock = Stock::where(
            'variant_id',
            $demarchage->variant_id
        )->first();

        $stock->increment(
            'quantity',
            $demarchage->quantity
        );

        $demarchage->update([
            'status' => 'returned',
            'return_date' => now(),
        ]);

        StockMovement::create([
            'variant_id' => $demarchage->variant_id,
            'type' => 'in',
            'quantity' => $demarchage->quantity,
            'reason' => 'retour démarchage',
            'user_id' => auth()->id(),
        ]);

        return back();
    }

    public function confirmSale(
        AccessoryDemarchage $demarchage
    ) {
        $demarchage->update([
            'status' => 'sold',
            'return_date' => now(),
        ]);

        return back();
    }
}
