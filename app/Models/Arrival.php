<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Arrival extends Model
{
    protected $fillable = [
        'reference',
        'supplier',
        'arrival_date',
        'notes',
        'shop_id'
    ];

    public function phones()
    {
        return $this->hasMany(
            Phone::class
        );
    }

    public function shop()
    {
        return $this->belongsTo(Shop::class);
    }
}
