<?php

// namespace App\Http\Controllers;

// use App\Models\Product;
// use App\Models\Category;
// use Inertia\Inertia;
// use Illuminate\Http\Request;

// class ProductController extends Controller
// {

//     public function index()
//     {

//         $products = Product::with('category')->get();

//         return Inertia::render('Products/ProductsIndex',[
//             'products'=>$products
//         ]);
//     }

//     public function create()
//     {

//         $categories = Category::all();

//         return Inertia::render('Products/CreateProduct',[
//             'categories'=>$categories
//         ]);
//     }

//     public function store(Request $request)
//     {

//         Product::create([
//             'brand'=>$request->brand,
//             'category_id'=>$request->category_id
//         ]);

//         return redirect()->route('products.index');
//     }

//     public function edit(Product $product)
//     {

//         $categories = Category::all();

//         return Inertia::render('Products/EditProduct',[
//             'product'=>$product,
//             'categories'=>$categories
//         ]);
//     }

//     public function update(Request $request, Product $product)
//     {

//         $product->update([
//             'brand'=>$request->brand,
//             'category_id'=>$request->category_id
//         ]);

//         return redirect()->route('products.index');
//     }

//     public function destroy(Product $product)
//     {

//         $product->delete();

//         return redirect()->route('products.index');
//     }

// }

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Category;
use Inertia\Inertia;
use Illuminate\Http\Request;

class ProductController extends Controller
{

    public function index()
    {
        $products = Product::with('category')
            ->where('shop_id', activeShopId()) // 🔥 IMPORTANT
            ->get();

        return Inertia::render('Products/ProductsIndex', [
            'products' => $products
        ]);
    }

    public function create()
    {
        return Inertia::render('Products/CreateProduct', [
            'categories' => Category::all()
        ]);
    }

    public function store(Request $request)
    {
        // 🔥 VALIDATION
        $request->validate([
            'brand' => 'required|string|max:255',
            'category_id' => 'required|exists:categories,id'
        ]);

        Product::create([
            'brand' => $request->brand,
            'category_id' => $request->category_id,
            'shop_id' => activeShopId() // 🔥 MULTI BOUTIQUE
        ]);

        return redirect()->route('products.index');
    }

    public function edit(Product $product)
    {
        // 🔒 SECURITÉ
        if ($product->shop_id !== activeShopId()) {
            abort(403);
        }

        return Inertia::render('Products/EditProduct', [
            'product' => $product,
            'categories' => Category::all()
        ]);
    }

    public function update(Request $request, Product $product)
    {
        // 🔒 SECURITÉ
        if ($product->shop_id !== activeShopId()) {
            abort(403);
        }

        // 🔥 VALIDATION
        $request->validate([
            'brand' => 'required|string|max:255',
            'category_id' => 'required|exists:categories,id'
        ]);

        $product->update([
            'brand' => $request->brand,
            'category_id' => $request->category_id
        ]);

        return redirect()->route('products.index');
    }

    public function destroy(Product $product)
    {
        // 🔒 SECURITÉ
        if ($product->shop_id !== activeShopId()) {
            abort(403);
        }

        $product->delete();

        return redirect()->route('products.index');
    }
}
