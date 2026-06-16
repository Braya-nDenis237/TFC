<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PhoneMovement extends Model
{
    protected $fillable = [
        'phone_id',
        'user_id',
        'type',
        'reason',
    ];

    public function phone()
    {
        return $this->belongsTo(Phone::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
