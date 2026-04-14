<?php

namespace App\Models;

use App\Scopes\ShopScope;

use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    protected $fillable = [
        'sale_id',
        'amount',
        'method',
        'shop_id'
    ];

    public function sale()
    {
        return $this->belongsTo(Sale::class);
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
