<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\ProductVariantController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\PhoneController;
use App\Http\Controllers\SaleController;
use App\Http\Controllers\StockController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RepairController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\ShopController;
use App\Http\Controllers\LogController;
// use Illuminate\Foundation\Application;
use Inertia\Inertia;
use App\Http\Controllers\DashboardController;



// Route::get('/', function () {
//     if (auth()->check()) {
//         return redirect()->route('dashboard');
//     }
//     return redirect()->route('login');
// });


// Route::get('/dashboard', [DashboardController::class, 'index'])->middleware(['auth', 'verified'])->name('dashboard');

// Route::middleware('auth')->group(function () {
//     Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
//     Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
//     Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
// });

// Route::middleware(['auth', 'role:admin'])->group(function () {

//     Route::resource('users', UserController::class);
// });

// Route::middleware('auth')->group(function () {

//     Route::Resource('products', ProductController::class);
// });

// Route::middleware(['auth'])->group(function () {

//     Route::resource('variants', ProductVariantController::class);
// });

// Route::middleware(['auth'])->group(function () {

//     Route::resource('categories', CategoryController::class);
// });

// Route::middleware(['auth'])->group(function () {

//     Route::resource('phones', PhoneController::class);
// });



// Route::middleware(['auth'])->group(function () {

//     Route::get('/stats', [SaleController::class, 'stats']);
//     Route::get('/sales/{id}/invoice', [SaleController::class, 'invoice']);
//     Route::post('/payments', [SaleController::class, 'addPayment']);
//     Route::post('/stock/add', [StockController::class, 'addStock']);
//     Route::post('/stock/remove', [StockController::class, 'removeStock']);
//     Route::get('/stock', [StockController::class, 'index']);
//     Route::post('/stock/adjust', [StockController::class, 'adjustStock']);
//     Route::get('/stock/dashboard', [StockController::class, 'dashboard']);
//     Route::resource('repairs', RepairController::class);
//     Route::get('/reports', [ReportController::class, 'index']);
//     Route::resource('shops', ShopController::class);
//     Route::get('/pos', function () {
//         return Inertia::render('POS/Pos');
//     });
//     Route::post('/sales', [SaleController::class, 'store']);
//     Route::get('/sales', [SaleController::class, 'index']);
//     Route::get('/phone/search', [PhoneController::class, 'search']);
// });

// Route::middleware(['auth', 'role:admin'])->group(function () {

//     Route::post('/switch-shop', [UserController::class, 'switchShop']);
//     Route::post('/switch-back', [UserController::class, 'switchBack']);
// });

// require __DIR__ . '/auth.php';



Route::get('/', function () {
    return auth()->check()
        ? redirect()->route('dashboard')
        : redirect()->route('login');
});

Route::middleware(['auth'])->group(function () {

    // DASHBOARD
    Route::get('/dashboard', [DashboardController::class, 'index'])
        ->name('dashboard');

    //  PROFILE
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    //  USERS (admin)
    Route::resource('users', UserController::class)
        ->middleware('permission:manage_users');

    //  SHOPS (admin)
    Route::resource('shops', ShopController::class)
        ->middleware('permission:manage_shops');

    //  PRODUITS (lecture)
    Route::resource('products', ProductController::class)
        ->middleware('permission:view_products');

    //  VARIANTS
    Route::resource('variants', ProductVariantController::class)
        ->middleware('permission:view_products');

    //  CATEGORIES
    Route::resource('categories', CategoryController::class)
        ->middleware('permission:view_products');

    //  PHONES
    Route::resource('phones', PhoneController::class)
        ->middleware('permission:manage_phones');

    Route::get('/phone/search', [PhoneController::class, 'search'])
        ->middleware('permission:manage_phones');

    //  SALES
    // Route::get('/sales', [SaleController::class, 'index'])
    //     ->middleware('permission:view_sales');

    Route::post('/sales', [SaleController::class, 'store'])
        ->middleware('permission:create_sale');

    Route::get('/sales/{id}/invoice', [SaleController::class, 'invoice'])
        ->middleware('permission:view_sales');

    Route::post('/payments', [SaleController::class, 'addPayment'])
        ->middleware('permission:add_payment');
    Route::post('/sales/{sale}/pay', [SaleController::class, 'addPayment']);

    Route::get('/leaderboard', [SaleController::class, 'leaderboard']);

    //SALES HISTORY
    Route::get('/invoices', [SaleController::class, 'index'])->name('sales.index');
    Route::get('/invoices/{sale}', [SaleController::class, 'show'])->name('sales.show');
    //SALES DEBTORS
    Route::get('/debtors', [SaleController::class, 'debtors'])->name('sales.debtors');
    Route::get('/clients/{client}/debts', [SaleController::class, 'clientDebts'])->name('sales.clientDebts');

    // STATS
    Route::get('/stats', [SaleController::class, 'stats'])
        ->middleware('permission:view_reports');

    //  STOCK
    Route::get('/stock', [StockController::class, 'index'])
        ->middleware('permission:view_stock');

    Route::post('/stock/add', [StockController::class, 'addStock'])
        ->middleware('permission:manage_stock');

    Route::post('/stock/remove', [StockController::class, 'removeStock'])
        ->middleware('permission:manage_stock');

    Route::post('/stock/adjust', [StockController::class, 'adjustStock'])
        ->middleware('permission:manage_stock');

    Route::get('/stock/dashboard', [StockController::class, 'dashboard'])
        ->middleware('permission:view_stock');

    //  REPAIRS
    Route::resource('repairs', RepairController::class)
        ->middleware('permission:manage_repairs');

    //  REPORTS
    Route::get('/reports', [ReportController::class, 'index'])
        ->middleware('permission:view_reports');

    //LOGS
    Route::get('/logs', [LogController::class, 'logs'])
        ->middleware(['auth', 'permission:view_reports']);

    //  POS
    Route::get('/pos', function () {
        return Inertia::render('POS/Pos');
    })->middleware('permission:create_sale');
});


// SWITCH SHOP (admin uniquement)
Route::middleware(['auth', 'permission:manage_shops'])->group(function () {

    Route::post('/switch-shop', [UserController::class, 'switchShop']);
    Route::post('/switch-back', [UserController::class, 'switchBack']);
});

require __DIR__ . '/auth.php';
