<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Scopes\ShopScope;

class StockMovement extends Model
{
    protected $fillable = [
        'variant_id',
        'type',
        'quantity',
        'reason',
        'user_id',
        'shop_id'
    ];

    public function variant()
    {
        return $this->belongsTo(ProductVariant::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
    public function shop()
    {
        return $this->belongsTo(Shop::class);
    }
    protected static function booted()
    {
        static::addGlobalScope(new ShopScope);
    }
}
