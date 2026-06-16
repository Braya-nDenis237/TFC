<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Arrival;
use Inertia\Inertia;

class ArrivalController extends Controller
{
    public function index()
    {
        $arrivals = Arrival::where(
            'shop_id',
            activeShopId()
        )
            ->withCount('phones')
            ->latest()
            ->get();

        return Inertia::render(
            'Arrivals/Index',
            [
                'arrivals' => $arrivals
            ]
        );
    }

    public function create()
    {
        return Inertia::render('Arrivals/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'reference' => 'required|unique:arrivals',
            'arrival_date' => 'required|date',
            'supplier' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
        ]);

        Arrival::create([
            'reference' => $request->reference,
            'supplier' => $request->supplier,
            'arrival_date' => $request->arrival_date,
            'notes' => $request->notes,
            'shop_id' => activeShopId(),
        ]);

        return redirect()
            ->route('arrivals.index');
    }

    public function show(Arrival $arrival)
    {
        $arrival->load([
            'phones.variant.product'
        ]);

        $summary = $arrival->phones
            ->groupBy(function ($phone) {

                return $phone->variant->product->brand .
                    ' ' .
                    $phone->variant->model .
                    ' ' .
                    $phone->variant->storage . 'GB';
            })
            ->map(function ($phones, $label) {

                return [
                    'label' => $label,
                    'quantity' => $phones->count(),
                ];
            })
            ->values();

        return Inertia::render('Arrivals/Show', [
            'arrival' => $arrival,
            'summary' => $summary,
        ]);
    }
}
