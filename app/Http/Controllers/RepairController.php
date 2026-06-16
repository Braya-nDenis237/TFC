<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Repair;
use App\Models\PhoneMovement;
use Inertia\Inertia;

class RepairController extends Controller
{

    public function index()
    {
        $shopId = activeShopId();

        $repairs = Repair::with([
            'phone.variant.product'
        ])
            ->where('shop_id', $shopId)
            ->latest()
            ->get();

        return Inertia::render('Repairs/RepairsIndex', [
            'repairs' => $repairs
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'client_name' => 'required|string|max:255',
            'device' => 'required|string|max:255',
            'problem' => 'required|string',
            'price' => 'nullable|numeric|min:0',
        ]);


        Repair::create([
            'phone_id'      => $request->phone_id,
            'type'          => $request->type,
            'client_name'   => $request->client_name,
            'phone_number'  => $request->phone_number,
            'device'        => $request->device,
            'problem'       => $request->problem,
            'price'         => $request->price,
            'status'        => 'pending',
            'shop_id'       => activeShopId(),
        ]);


        return back();
    }

    public function create()
    {
        return Inertia::render(
            'Repairs/Create'
        );
    }

    public function update(
        Request $request,
        Repair $repair
    ) {
        if ($repair->shop_id != activeShopId()) {
            abort(403);
        }

        if ($repair->status === 'delivered') {
            return back()->withErrors([
                'repair' =>
                'Cette réparation est clôturée.'
            ]);
        }

        $request->validate([
            'status' =>
            'required|in:pending,in_progress,done,delivered',

            'price' =>
            'nullable|numeric|min:0',
        ]);

        $repair->update([
            'status' => $request->status,
            'price' => $request->price ?? $repair->price,
        ]);

        /*
    |--------------------------------------------------------------------------
    | FIN DE REPARATION
    |--------------------------------------------------------------------------
    */

        if (
            $request->status === 'done'
            &&
            $repair->phone_id
            &&
            $repair->type === 'stock_defect'
        ) {

            $repair->phone->update([
                'status' => 'in_stock'
            ]);

            PhoneMovement::create([
                'phone_id' => $repair->phone_id,
                'user_id' => auth()->id(),
                'type' => 'repair_done',
                'reason' => 'Réparation terminée',
            ]);
        }

        /*
    |--------------------------------------------------------------------------
    | SAV CLIENT
    |--------------------------------------------------------------------------
    */

        if (
            $request->status === 'done'
            &&
            $repair->phone_id
            &&
            $repair->type === 'stock_repair'
        ) {

            PhoneMovement::create([
                'phone_id' => $repair->phone_id,
                'user_id' => auth()->id(),
                'type' => 'sav_done',
                'reason' => 'SAV terminé',
            ]);
        }

        logActivity(
            'repair_update',
            'Réparation ID: ' . $repair->id
        );

        return back();
    }
}
