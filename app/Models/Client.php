<?php

namespace App\Models;

use App\Scopes\ShopScope;

use Illuminate\Database\Eloquent\Model;

class Client extends Model
{
    protected $fillable = [
        'name',
        'phone',
        'shop_id'
    ];

    protected static function booted()
    {
        static::addGlobalScope(new ShopScope);
    }

    public function shop()
    {
        return $this->belongsTo(Shop::class);
    }
}
