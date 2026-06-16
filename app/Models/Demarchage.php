<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Demarchage extends Model
{
    protected $fillable = [
        'phone_id',
        'name',
        'phone',
        'expected_amount',
        'received_amount',
        'status',
        'notes',
        'out_date',
        'return_date',
        'user_id',
    ];

    public function phoneDevice()
    {
        return $this->belongsTo(
            Phone::class,
            'phone_id'
        )->withoutGlobalScope(
            \App\Scopes\ShopScope::class
        );
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
