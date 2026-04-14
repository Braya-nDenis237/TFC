<?php

// namespace App\Http\Controllers;

// use App\Models\ProductVariant;
// use App\Models\Product;
// use Illuminate\Http\Request;
// use Inertia\Inertia;

// class ProductVariantController extends Controller
// {

//     public function index()
//     {
//         $variants = ProductVariant::with('product')->get();

//         return Inertia::render('Variants/VariantsIndex', [
//             'variants' => $variants
//         ]);
//     }

//     public function create()
//     {

//         $products = Product::with('category')->get();

//         return Inertia::render('Variants/CreateVariant', [
//             'products' => $products
//         ]);
//     }

//     public function store(Request $request)
//     {

//         ProductVariant::create([
//             'product_id' => $request->product_id,
//             'model' => $request->model,
//             'color' => $request->color,
//             'storage' => $request->storage
//         ]);

//         return redirect()->route('variants.index');
//     }
// }


namespace App\Http\Controllers;

use App\Models\ProductVariant;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductVariantController extends Controller
{

    public function index()
    {
        $variants = ProductVariant::with('product')
            ->whereHas('product', function ($q) {
                $q->where('shop_id', activeShopId());
            })
            ->get();

        return Inertia::render('Variants/VariantsIndex', [
            'variants' => $variants
        ]);
    }

    public function create()
    {
        $products = Product::with('category')
            ->where('shop_id', activeShopId())
            ->get();

        return Inertia::render('Variants/CreateVariant', [
            'products' => $products
        ]);
    }

    public function store(Request $request)
    {
        // 🔥 VALIDATION + UNIQUE
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'model' => 'required|string|max:255',
            'color' => 'required|string|max:100',
            'storage' => 'required|integer',

            // 🔥 EMPÊCHER DOUBLON
            'model' => [
                'required',
                function ($attribute, $value, $fail) use ($request) {

                    $exists = ProductVariant::where('product_id', $request->product_id)
                        ->where('model', $request->model)
                        ->where('color', $request->color)
                        ->where('storage', $request->storage)
                        ->exists();

                    if ($exists) {
                        $fail("Ce variant existe déjà !");
                    }
                }
            ],
        ]);

        ProductVariant::create([
            'product_id' => $request->product_id,
            'model' => $request->model,
            'color' => $request->color,
            'storage' => $request->storage
        ]);

        return redirect()->route('variants.index');
    }
}