<?php

use Illuminate\Support\Facades\Auth;

if (!function_exists('activeShopId')) {
    function activeShopId()
    {
        return session('active_shop_id') ?? Auth::user()->shop_id;
    }
}

function logActivity($action, $description = null)
{
    \App\Models\ActivityLog::create([
        'user_id' => auth()->id(),
        'shop_id' => activeShopId(),
        'action' => $action,
        'description' => $description
    ]);
}
