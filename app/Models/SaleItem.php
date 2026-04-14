<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SaleItem extends Model
{
    protected $fillable = [
        'sale_id',
        'phone_id',
        'price'
    ];
    public function phone()
    {
        return $this->belongsTo(Phone::class);
    }

    public function variant()
    {
        return $this->belongsTo(ProductVariant::class);
    }
}
