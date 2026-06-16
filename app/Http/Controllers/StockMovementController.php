<?php

namespace App\Http\Controllers;

use App\Models\StockMovement;
use Inertia\Inertia;

class StockMovementController extends Controller
{
    public function index()
    {
        $movements = StockMovement::with([
            'variant.product',
            'user'
        ])
        ->latest()
        ->paginate(50);

        return Inertia::render(
            'StockMovements/Index',
            [
                'movements' => $movements
            ]
        );
    }
}