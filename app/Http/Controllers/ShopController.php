<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Shop;
use Inertia\Inertia;

class ShopController extends Controller
{

    public function index()
    {
        if (auth()->user()->role !== 'admin') {
            abort(403);
        }

        return Inertia::render('Shops/Index', [
            'shops' => Shop::all()
        ]);
    }

    public function store(Request $request)
    {
        if (auth()->user()->role !== 'admin') {
            abort(403);
        }

        $request->validate([
            'name' => 'required|string|unique:shops,name'
        ]);

        Shop::create([
            'name' => $request->name
        ]);

        return back();
    }

    public function update(Request $request, Shop $shop)
    {
        if (auth()->user()->role !== 'admin') {
            abort(403);
        }

        $request->validate([
            'name' => 'required|string'
        ]);

        $shop->update([
            'name' => $request->name
        ]);

        return back();
    }

    public function destroy(Shop $shop)
    {
        if (auth()->user()->role !== 'admin') {
            abort(403);
        }

        // 🔥 empêcher suppression si utilisée
        if ($shop->users()->count() > 0) {
            return back()->with('error', 'Boutique utilisée par des utilisateurs');
        }

        if ($shop->sales()->count() > 0) {
            return back()->with('error', 'Boutique contient des ventes');
        }

        $shop->delete();

        return back();
    }
}
