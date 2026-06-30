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
use App\Http\Controllers\SearchController;
use App\Http\Controllers\ArrivalController;
use App\Http\Controllers\PhoneInventoryController;
use App\Http\Controllers\PhoneMovementController;
use App\Http\Controllers\StockMovementController;
use App\Http\Controllers\DemarchageController;
use App\Http\Controllers\DemarchagePaymentController;
use App\Http\Controllers\AccessoryDemarchageController;
// use Illuminate\Foundation\Application;
use Inertia\Inertia;
use App\Http\Controllers\DashboardController;
use App\Models\ProductVariant;
use App\Models\Client;

/********************
 *  WEB ROUTES
 ********************/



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
    //  REPORTS Shops comparison (admin)
    Route::get('/shops/comparison', [ReportController::class, 'shopsComparison'])
        ->middleware('permission:view_reports');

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



    Route::post('/sales', [SaleController::class, 'store'])
        ->middleware('permission:create_sale');

    Route::get('/sales/{id}/invoice', [SaleController::class, 'invoice'])
        ->middleware('permission:view_sales')->name('sales.invoice');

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

    //SALES validate
    Route::post(
        '/sales/{sale}/validate',
        [SaleController::class, 'validateSale']
    )->middleware(
        'permission:validate_sales'
    );

    Route::post(
        '/sales/{sale}/cancel',
        [SaleController::class, 'cancelSale']
    )->middleware('permission:cancel_sales');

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

    //stock mouvement
    Route::get(
        '/phone-movements',
        [PhoneMovementController::class, 'index']
    )->middleware('permission:view_stock');

    Route::get(
        '/stock-movements',
        [StockMovementController::class, 'index']
    )->middleware('permission:view_stock');

    //  REPAIRS
    Route::resource('repairs', RepairController::class)
        ->middleware('permission:manage_repairs');

    //  REPAIRS telephones
    Route::post(
        '/phones/{phone}/send-repair',
        [PhoneController::class, 'sendToRepair']
    );

    Route::resource(
        'repairs',
        RepairController::class
    );

    //  REPORTS
    Route::get('/reports', [ReportController::class, 'index'])
        ->middleware('permission:view_reports');

    //LOGS
    Route::get('/logs', [LogController::class, 'logs'])
        ->middleware(['auth', 'permission:view_reports']);

    //  POS
    Route::get('/pos', function () {

        $variants = ProductVariant::with([
            'product.category',
            'stock'
        ])
            ->whereHas('product.category', function ($q) {
                $q->where('is_serialized', false);
            })
            ->get();

        $clients = Client::where('shop_id', activeShopId())->get();

        return Inertia::render('POS/Pos', [
            'variants' => $variants,
            'clients' => $clients,
        ]);
    })->middleware('permission:create_sale');
    //  GLOBAL SEARCH
    Route::get('/global-search', [SearchController::class, 'search']);
});


// SWITCH SHOP (admin uniquement)
Route::middleware(['auth', 'permission:manage_shops'])->group(function () {

    Route::post('/switch-shop', [UserController::class, 'switchShop']);
    // Route::post('/switch-back', [UserController::class, 'switchBack']);
});

// arrivals
Route::resource('arrivals', ArrivalController::class);
Route::get(
    '/arrivals/{arrival}',
    [ArrivalController::class, 'show']
)->name('arrivals.show');

//inventory
// Route::get(
//     '/phone-inventory',
//     [PhoneInventoryController::class, 'index']
// );
Route::get(
    '/phone-inventory',
    [PhoneInventoryController::class, 'index']
)
    ->middleware('permission:view_stock')
    ->name('phone.inventory');

Route::get(
    '/phone-inventory/model/{variant}',
    [PhoneInventoryController::class, 'show']
)->name('phone.inventory.show');

Route::get(
    '/phones/{phone}',
    [PhoneController::class, 'show']
)->name('phones.show');

//Demarches
Route::resource(
    'demarchages',
    DemarchageController::class
)->only([
    'index',
    'store',
    'show'
]);

Route::get(
    '/demarchages',
    [DemarchageController::class, 'index']
);

Route::post(
    '/demarchages/{demarchage}/return',
    [
        DemarchageController::class,
        'returnStock'
    ]
);

// Route::post(
//     '/demarchages/{demarchage}/partial',
//     [
//         DemarchageController::class,
//         'partialPayment'
//     ]
// );

Route::post(
    '/demarchages/{demarchage}/confirm-sale',
    [
        DemarchageController::class,
        'confirmSale'
    ]
);

Route::post(
    '/demarchages/{demarchage}/payments',
    [DemarchagePaymentController::class, 'store']
);

Route::get(
    "/demarchages/{demarchage}",
    [DemarchageController::class,"show"]
);

//demarchages de accessoires

Route::resource(
    'accessory-demarchages',
    AccessoryDemarchageController::class
)->only([
    'index',
    'store'
]);

Route::post(
    '/accessory-demarchages/{demarchage}/return',
    [
        AccessoryDemarchageController::class,
        'returnStock'
    ]
);

Route::post(
    '/accessory-demarchages/{demarchage}/confirm-sale',
    [
        AccessoryDemarchageController::class,
        'confirmSale'
    ]
);

Route::get(
    '/reports/daily/export',
    [ReportController::class, 'exportDaily']
)->name('reports.daily.export');

Route::get(
    '/reports/inventory/export',
    [ReportController::class, 'exportInventory']
)->name('reports.inventory.export');

Route::get(
    '/reports/demarchages/export',
    [ReportController::class, 'exportDemarchages']
)->name('reports.demarchage.export');

Route::get(
    '/reports/arrivals/export',
    [ReportController::class, 'exportArrivals']
)->name('reports.arrival.export');

Route::get(
    '/reports/repairs/export',
    [ReportController::class, 'exportRepairs']
)->name('reports.repairs.export');

require __DIR__ . '/auth.php';
