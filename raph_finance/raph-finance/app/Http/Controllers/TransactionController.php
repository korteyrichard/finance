<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class TransactionController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        if ($user->role === 'ADMIN') {
            return response()->json(Transaction::all());
        } else {
            return response()->json(Transaction::where('createdByUserId', $user->userId)->get());
        }
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'paymentId' => 'required|uuid|exists:payments,id',
            'transactionDate' => 'required|date',
            'amount' => 'required|numeric|min:0',
            'type' => 'required|in:LOAN_PAYMENT,DEPOSIT,WITHDRAWAL',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $transaction = Transaction::create(array_merge($request->all(), ['createdByUserId' => Auth::id()]));

        return response()->json($transaction, 201);
    }

    public function show(Transaction $transaction)
    {
        $user = Auth::user();
        if ($user->role === 'ADMIN' || $transaction->createdByUserId === $user->userId) {
            return response()->json($transaction);
        }
        return response()->json(['message' => 'Unauthorized'], 403);
    }

    public function update(Request $request, Transaction $transaction)
    {
        $user = Auth::user();
        if ($user->role !== 'ADMIN') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validator = Validator::make($request->all(), [
            'paymentId' => 'sometimes|required|uuid|exists:payments,id',
            'transactionDate' => 'sometimes|required|date',
            'amount' => 'sometimes|required|numeric|min:0',
            'type' => 'sometimes|required|in:LOAN_PAYMENT,DEPOSIT,WITHDRAWAL',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $transaction->update($request->all());

        return response()->json($transaction);
    }

    public function destroy(Transaction $transaction)
    {
        $user = Auth::user();
        if ($user->role !== 'ADMIN') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $transaction->delete();

        return response()->json(['message' => 'Transaction deleted successfully']);
    }
}
