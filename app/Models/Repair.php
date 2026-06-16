<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Scopes\ShopScope;

class Repair extends Model
{
    protected $fillable = [

        'phone_id',

        'type',

        'client_name',
        'phone_number',

        'shop_id',

        'device',
        'problem',

        'price',

        'status',
    ];

    public function shop()
    {
        return $this->belongsTo(Shop::class);
    }

    protected static function booted()
    {
        static::addGlobalScope(new ShopScope);
    }

    public function phone()
    {
        return $this->belongsTo(
            Phone::class
        );
    }
}
