<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Client extends Model
{
    use HasFactory, HasUuids;

    protected $primaryKey = 'clientId';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'firstName',
        'lastName',
        'dateOfBirth',
        'gender',
        'idNumber',
        'email',
        'phone',
        'address',
        'createdByUserId'
    ];

    public function user()
    {
        return $this->belongsTo(User::class, 'createdByUserId', 'userId');
    }

    public function loans()
    {
        return $this->hasMany(Loan::class, 'clientId', 'clientId');
    }

    public function payments()
    {
        return $this->hasMany(Payment::class, 'clientId', 'clientId');
    }
}
