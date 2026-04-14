<?php

// namespace App\Http\Controllers;

// use App\Models\Category;
// use Illuminate\Http\Request;
// use Inertia\Inertia;

// class CategoryController extends Controller
// {

//     public function index()
//     {
//         $categories = Category::all();

//         return Inertia::render('Categories/CategoriesIndex', [
//             'categories' => $categories
//         ]);
//     }

//     public function create()
//     {
//         return Inertia::render('Categories/CreateCategory');
//     }

//     public function store(Request $request)
//     {

//         Category::create([
//             'name' => $request->name,
//             'is_serialized' => $request->is_serialized
//         ]);

//         return redirect()->route('categories.index');
//     }

//     public function edit(Category $category)
//     {
//         return Inertia::render('Categories/EditCategory', [
//             'category' => $category
//         ]);
//     }

//     public function update(Request $request, Category $category)
//     {

//         $category->update([
//             'name' => $request->name,
//             'is_serialized' => $request->is_serialized
//         ]);

//         return redirect()->route('categories.index');
//     }

//     public function destroy(Category $category)
//     {
//         $category->delete();

//         return redirect()->route('categories.index');
//     }
// }


namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CategoryController extends Controller
{

    public function index()
    {
        $categories = Category::latest()->get();

        return Inertia::render('Categories/CategoriesIndex', [
            'categories' => $categories
        ]);
    }

    public function create()
    {
        return Inertia::render('Categories/CreateCategory');
    }

    public function store(Request $request)
    {
        // 🔥 VALIDATION
        $request->validate([
            'name' => 'required|string|max:255|unique:categories,name',
            'is_serialized' => 'boolean'
        ]);

        Category::create([
            'name' => $request->name,
            'is_serialized' => $request->is_serialized ?? false
        ]);

        return redirect()->route('categories.index');
    }

    public function edit(Category $category)
    {
        return Inertia::render('Categories/EditCategory', [
            'category' => $category
        ]);
    }

    public function update(Request $request, Category $category)
    {
        // 🔥 VALIDATION
        $request->validate([
            'name' => 'required|string|max:255|unique:categories,name,' . $category->id,
            'is_serialized' => 'boolean'
        ]);

        $category->update([
            'name' => $request->name,
            'is_serialized' => $request->is_serialized ?? false
        ]);

        return redirect()->route('categories.index');
    }

    public function destroy(Category $category)
    {         // CHECK IF CATEGORY USED
        if ($category->products()->exists()) {
            return back()->with('error', 'Catégorie utilisée');
        }
        $category->delete();

        return redirect()->route('categories.index');
    }
}
