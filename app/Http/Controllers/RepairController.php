<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Repair;
use Inertia\Inertia;

class RepairController extends Controller
{

    public function index()
    {
        $shopId = activeShopId();

        $repairs = Repair::all()
            ->latest()
            ->get();

        return Inertia::render('Repairs/RepairsIndex', [
            'repairs' => $repairs
        ]);
    }

    public function store(Request $request)
    {
        $shopId = activeShopId();

        Repair::create([
            'client_name' => $request->client_name,
            'phone_number' => $request->phone_number,
            'device' => $request->device,
            'problem' => $request->problem,
            'price' => $request->price,
            'status' => 'pending',
            'shop_id' => $shopId // 🔥 IMPORTANT
        ]);
        $request->validate([
            'status' => 'required|in:pending,in_progress,done,delivered',
            'price' => 'nullable|numeric'
        ]);



        return back();
    }

    public function update(Request $request, Repair $repair)
    {
        if ($repair->shop_id != activeShopId()) {
            abort(403);
        }

        $repair->update([
            'status' => $request->status,
            'price' => $request->price
        ]);

        logActivity(
            'repair_update',
            'Réparation ID: ' . $repair->id
        );

        return back();
    }
}
