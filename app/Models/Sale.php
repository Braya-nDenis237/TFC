<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Scopes\ShopScope;

class Sale extends Model
{
    protected $fillable = [
        'client_name',
        'total',
        'paid',
        'due_date',
        'user_id',
        'client_id',
        'shop_id',
        'remaining',
        'payment_status',
        'cashier_id',
        'validation_status',
        'validated_at',
        'invoice_number',
    ];

    public function items()
    {
        return $this->hasMany(SaleItem::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
    public function payments()
    {
        return $this->hasMany(Payment::class);
    }
    public function client()
    {
        return $this->belongsTo(Client::class);
    }

    public function shop()
    {
        return $this->belongsTo(Shop::class);
    }

    protected static function booted()
    {
        static::addGlobalScope(new ShopScope);
    }

    public function cashier()
    {
        return $this->belongsTo(
            User::class,
            'cashier_id'
        );
    }
}
