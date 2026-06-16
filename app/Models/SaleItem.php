<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SaleItem extends Model
{
    protected $fillable = [
        'sale_id',
        'phone_id',
        'variant_id',
        'quantity',
        'price',
        'purchase_price',
    ];
    public function phone()
    {
        return $this->belongsTo(Phone::class);
    }

    public function variant()
    {
        return $this->belongsTo(ProductVariant::class);
    }
    public function sale()
    {
        return $this->belongsTo(Sale::class);
    }
}
