<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DemarchagePayment extends Model
{
    protected $fillable = [
        'demarchage_id',
        'amount',
        'payment_method',
        'reference',
        'notes',
        'payment_date',
        'user_id',
    ];

    protected $casts = [
        'payment_date' => 'datetime',
    ];

    public function demarchage()
    {
        return $this->belongsTo(Demarchage::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}