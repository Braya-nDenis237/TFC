<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Scopes\ShopScope;

class Phone extends Model
{
    protected $fillable = [
        'variant_id',
        'imei',
        'reference_code',
        'condition',
        'purchase_price',
        'sale_price',
        'status',
        'shop_id',
        'arrival_id'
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

    public function arrival()
    {
        return $this->belongsTo(
            Arrival::class
        );
    }

    public function movements()
    {
        return $this->hasMany(PhoneMovement::class);
    }

    public function demarchages()
    {
        return $this->hasMany(Demarchage::class);
    }

    public function saleItem()
    {
        return $this->hasOne(
            SaleItem::class
        );
    }

    public function repairs()
    {
        return $this->hasMany(
            Repair::class
        );
    }
}
