<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProductVariant extends Model
{
    protected $fillable = [
        'product_id',
        'model',
        'color',
        'storage',
        'purchase_price',
        'sale_price'
    ];
    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    public function phones()
    {
        return $this->hasMany(Phone::class, 'variant_id');
    }

    public function stock()
    {
        return $this->hasOne(Stock::class, 'variant_id');
    }

    public function movements()
    {
        return $this->hasMany(StockMovement::class, 'variant_id');
    }

    public function accessoryDemarchages()
    {
        return $this->hasMany(
            AccessoryDemarchage::class
        );
    }
}
