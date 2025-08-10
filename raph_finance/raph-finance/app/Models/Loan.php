<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Loan extends Model
{
    use HasFactory, HasUuids;

    protected $primaryKey = 'loanId';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'clientId',
        'loanAmount',
        'interestRate',
        'repaymentTerm',
        'monthlyRepayment',
        'startDate',
        'endDate',
        'createdByUserId',
        'amountLeft',
        'paymentAmount'
    ];

    public function client()
    {
        return $this->belongsTo(Client::class, 'clientId', 'clientId');
    }

    public function user()
    {
        return $this->belongsTo(User::class, 'createdByUserId', 'userId');
    }

    public function payments()
    {
        return $this->hasMany(Payment::class, 'loanId', 'loanId');
    }
}
