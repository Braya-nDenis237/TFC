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

    public function payments()
    {
        return $this->hasMany(DemarchagePayment::class);
    }

    public function getCalculatedReceivedAmountAttribute()
    {
        return $this->payments()->sum('amount');
    }

    public function getRemainingAmountAttribute()
    {
        return $this->expected_amount - $this->calculated_received_amount;
    }

    public function getProgressAttribute()
    {
        if ($this->expected_amount == 0) {
            return 0;
        }

        return round(
            ($this->calculated_received_amount / $this->expected_amount) * 100,
            1
        );
    }
}
