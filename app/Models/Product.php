<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
// use App\Scopes\ShopScope;

class Product extends Model
{

    protected $fillable = [
        'brand',
        'category_id',
        'shop_id'
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function variants()
    {
        return $this->hasMany(ProductVariant::class);
    }

    public function shop()
    {
        return $this->belongsTo(\App\Models\Shop::class);
    }

    protected static function booted()
    {
        static::addGlobalScope('shop', function ($query) {
            $query->where('shop_id', activeShopId());
        });
    }
    // protected static function booted()
    // {
    //     static::addGlobalScope(new ShopScope);
    // }
}
