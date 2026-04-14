<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Scopes\ShopScope;


class Stock extends Model
{
    protected $fillable = [
        'variant_id',
        'quantity',
        'min_stock',
        'shop_id'
    ];

    public function variant()
    {
        return $this->belongsTo(ProductVariant::class);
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
