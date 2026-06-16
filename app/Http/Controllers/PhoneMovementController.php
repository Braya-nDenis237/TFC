<?php

namespace App\Http\Controllers;

use App\Models\PhoneMovement;
use Inertia\Inertia;

class PhoneMovementController extends Controller
{
    public function index()
    {
        $movements = PhoneMovement::with([
            'phone.variant.product',
            'user'
        ])
        ->latest()
        ->paginate(50);

        return Inertia::render(
            'PhoneMovements/Index',
            [
                'movements' => $movements
            ]
        );
    }
}