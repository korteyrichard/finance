<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Payment extends Model
{
    use HasFactory, HasUuids;

    protected $primaryKey = 'id';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'loanId',
        'amount',
        'clientId',
        'createdByUserId'
    ];

    public function loan()
    {
        return $this->belongsTo(Loan::class, 'loanId', 'loanId');
    }

    public function client()
    {
        return $this->belongsTo(Client::class, 'clientId', 'clientId');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'createdByUserId', 'userId');
    }

    public function transactions()
    {
        return $this->hasMany(Transaction::class, 'paymentId', 'id');
    }
}
