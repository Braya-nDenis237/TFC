<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AccessoryDemarchage extends Model
{
    protected $fillable = [
        'variant_id',
        'shop_id',
        'name',
        'phone',
        'quantity',
        'expected_amount',
        'status',
        'notes',
        'out_date',
        'return_date',
        'user_id',
    ];

    public function variant()
    {
        return $this->belongsTo(ProductVariant::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}