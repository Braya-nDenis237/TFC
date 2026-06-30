<?php


namespace App\Http\Controllers;

use App\Models\ProductVariant;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductVariantController extends Controller
{

    public function index()
    {
        $variants = ProductVariant::with([
            'product.category'
        ])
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
        // dd(activeShopId());
        // dd($request->all());
        logger($request->all());
        //  VALIDATION + UNIQUE

        $product = Product::with('category')
            ->findOrFail($request->product_id);

        if ($product->category->is_serialized) {

            $request->validate([
                'product_id' => 'required|exists:products,id',
                'model' => 'required|string|max:255',
                'color' => 'required|string|max:100',
                'storage' => 'required|integer|min:1',
            ]);
        } else {

            $request->validate([
                'product_id' => 'required|exists:products,id',
                'model' => 'required|string|max:255',
                'purchase_price' => 'required|numeric|min:0',
                'sale_price' => 'required|numeric|min:0',
            ]);
        }

        $existsQuery = ProductVariant::where(
            'product_id',
            $request->product_id
        );

        if ($product->category->is_serialized) {

            $existsQuery
                ->where('model', $request->model)
                ->where('color', $request->color)
                ->where('storage', $request->storage);
        } else {

            $existsQuery
                ->where('model', $request->model);
        }

        if ($existsQuery->exists()) {
            return back()->withErrors([
                'product_id' => 'Ce variant existe déjà.'
            ]);
        }

        ProductVariant::create([
            'product_id' => $request->product_id,
            'model' => $request->model,

            'color' => $product->category->is_serialized
                ? $request->color
                : null,

            'storage' => $product->category->is_serialized
                ? $request->storage
                : null,

            'purchase_price' => $request->purchase_price,
            'sale_price' => $request->sale_price,
        ]);

        return redirect()->route('variants.index');
    }

    public function edit(ProductVariant $variant)
    {
        $variant->load('product.category');

        abort_if(
            $variant->product->shop_id !== activeShopId(),
            403
        );

        $products = Product::with('category')
            ->where('shop_id', activeShopId())
            ->get();

        return Inertia::render('Variants/EditVariant', [
            'variant' => $variant,
            'products' => $products,
        ]);
    }

    public function update(Request $request, ProductVariant $variant)
    {
        $variant->load('product.category');

        abort_if(
            $variant->product->shop_id !== activeShopId(),
            403
        );

        $product = Product::with('category')
            ->findOrFail($request->product_id);

        if ($product->category->is_serialized) {

            $request->validate([
                'product_id' => 'required|exists:products,id',
                'model' => 'required|string|max:255',
                'color' => 'required|string|max:100',
                'storage' => 'required|integer|min:1',
            ]);
        } else {

            $request->validate([
                'product_id' => 'required|exists:products,id',
                'model' => 'required|string|max:255',
                'purchase_price' => 'required|numeric|min:0',
                'sale_price' => 'required|numeric|min:0',
            ]);
        }

        $exists = ProductVariant::where('product_id', $request->product_id)
            ->where('id', '!=', $variant->id);

        if ($product->category->is_serialized) {

            $exists
                ->where('model', $request->model)
                ->where('color', $request->color)
                ->where('storage', $request->storage);
        } else {

            $exists->where('model', $request->model);
        }

        if ($exists->exists()) {

            return back()->withErrors([
                'product_id' => 'Ce variant existe déjà.',
            ]);
        }

        $variant->update([
            'product_id' => $request->product_id,
            'model' => $request->model,

            'color' => $product->category->is_serialized
                ? $request->color
                : null,

            'storage' => $product->category->is_serialized
                ? $request->storage
                : null,

            'purchase_price' => $request->purchase_price,
            'sale_price' => $request->sale_price,
        ]);

        return redirect()
            ->route('variants.index')
            ->with('success', 'Variant modifié.');
    }

    public function destroy(ProductVariant $variant)
    {
        $variant->load('product');

        abort_if(
            $variant->product->shop_id !== activeShopId(),
            403
        );

        if (
            $variant->phones()->exists() ||
            $variant->stock()->exists() ||
            $variant->movements()->exists()
        ) {
            return back()->withErrors([
                'variant' =>
                'Impossible de supprimer ce variant car il est utilisé.',
            ]);
        }

        $variant->delete();

        return back()->with('success', 'Variant supprimé.');
    }
}
