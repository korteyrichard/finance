<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Transaction extends Model
{
    use HasFactory, HasUuids;

    protected $primaryKey = 'id';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'paymentId',
        'transactionDate',
        'amount',
        'type',
        'createdByUserId'
    ];

    public function payment()
    {
        return $this->belongsTo(Payment::class, 'paymentId', 'id');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'createdByUserId', 'userId');
    }
}
