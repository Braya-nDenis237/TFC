<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Scopes\ShopScope;

class Repair extends Model
{
    protected $fillable = [
        'client_name',
        'phone_number',
        'device',
        'problem',
        'price',
        'status',
        'shop_id'
    ];

    public function shop()
    {
        return $this->belongsTo(Shop::class);
    }

    protected static function booted()
    {
        static::addGlobalScope(new ShopScope);
    }
}
