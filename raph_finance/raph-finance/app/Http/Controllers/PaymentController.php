<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use App\Models\Loan;
use App\Models\Client;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;

class PaymentController extends Controller
{
    public function createPayment(Request $request, $clientId, $loanId): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'amount' => 'required|numeric|min:0.01',
        ]);

        if ($validator->fails()) {
            return response()->json(['message' => $validator->errors()->first()], 400);
        }

        if (!$clientId) {
            return response()->json(['message' => 'provide client id'], 400);
        }

        if (!$loanId) {
            return response()->json(['message' => 'provide loan id'], 400);
        }

        $paymentAmount = $request->amount;

        try {
            DB::beginTransaction();

            $payment = Payment::create([
                'loan_id' => $loanId,
                'client_id' => $clientId,
                'amount' => $paymentAmount,
                'created_by_user_id' => Auth::id(),
            ]);

            $loan = Loan::find($loanId);
            if (!$loan) {
                DB::rollBack();
                return response()->json(['message' => 'loan not found'], 404);
            }

            $newAmountLeft = $loan->amount_left - $paymentAmount;
            $loan->update(['amount_left' => $newAmountLeft]);

            DB::commit();

            return response()->json([
                'message' => 'payment created successfully',
                'payment' => $payment,
                'updatedLoan' => $loan->fresh(),
            ], 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }

    public function getPayments(): JsonResponse
    {
        try {
            $payments = Payment::with([
                'client:id,first_name,last_name,email,phone',
                'user:id,name,email,role',
                'loan:id,loan_amount,amount_left,interest_rate'
            ])->where('created_by_user_id', Auth::id())->get();

            if ($payments->isEmpty()) {
                return response()->json(['message' => 'No payments found'], 404);
            }

            return response()->json(['payments' => $payments]);
        } catch (\Exception $e) {
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }

    public function getClientPayments($clientId): JsonResponse
    {
        try {
            if (!$clientId) {
                return response()->json(['message' => 'provide client id'], 400);
            }

            $payments = Payment::where('client_id', $clientId)->get();

            if ($payments->isEmpty()) {
                return response()->json(['message' => 'payments not found'], 404);
            }

            return response()->json(['payments' => $payments]);
        } catch (\Exception $e) {
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }

    public function getAllPayments(): JsonResponse
    {
        try {
            $payments = Payment::with([
                'client:id,first_name,last_name,email,phone',
                'user:id,name,email,role',
                'loan:id,loan_amount,amount_left,interest_rate'
            ])->get();

            if ($payments->isEmpty()) {
                return response()->json(['message' => 'payments not found'], 404);
            }

            return response()->json(['payments' => $payments]);
        } catch (\Exception $e) {
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }

    public function deletePayment($id): JsonResponse
    {
        try {
            if (!$id) {
                return response()->json(['message' => 'provide payment id'], 400);
            }

            $payment = Payment::find($id);
            if (!$payment) {
                return response()->json(['message' => 'payment not found'], 404);
            }

            $deletedAmount = $payment->amount;
            $loan = Loan::find($payment->loan_id);
            if (!$loan) {
                return response()->json(['message' => 'loan not found'], 404);
            }

            DB::beginTransaction();

            $payment->delete();
            $newAmountLeft = $loan->amount_left + $deletedAmount;
            $loan->update(['amount_left' => $newAmountLeft]);

            DB::commit();

            return response()->json(['message' => 'payment deleted successfully']);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }

    public function updatePayment(Request $request, $id): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'amount' => 'required|numeric|min:0.01',
        ]);

        if ($validator->fails()) {
            return response()->json(['message' => $validator->errors()->first()], 400);
        }

        if (!$id) {
            return response()->json(['message' => 'provide payment id'], 400);
        }

        $paymentAmount = $request->amount;

        try {
            $payment = Payment::find($id);
            if (!$payment) {
                return response()->json(['message' => 'payment not found'], 404);
            }

            $loan = Loan::find($payment->loan_id);
            if (!$loan) {
                return response()->json(['message' => 'loan not found'], 404);
            }

            if ($paymentAmount > $loan->amount_left) {
                return response()->json(['message' => 'Payment amount cannot be greater than loan amount'], 400);
            }

            DB::beginTransaction();

            $oldAmount = $payment->amount;
            $payment->update(['amount' => $paymentAmount]);

            $newAmountLeft = $paymentAmount > $oldAmount 
                ? $loan->amount_left - ($paymentAmount - $oldAmount)
                : $loan->amount_left + ($oldAmount - $paymentAmount);

            $loan->update(['amount_left' => $newAmountLeft]);

            DB::commit();

            return response()->json([
                'message' => 'payment updated successfully',
                'updatedPayment' => $payment->fresh(),
            ]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }

    public function singlePayment($id): JsonResponse
    {
        try {
            if (!$id) {
                return response()->json(['message' => 'Provide payment id'], 400);
            }

            $payment = Payment::with([
                'client:id,first_name,last_name,email,phone',
                'user:id,name,email,role',
                'loan:id,loan_amount,amount_left,interest_rate'
            ])->find($id);

            if (!$payment) {
                return response()->json(['message' => 'Payment not found'], 404);
            }

            return response()->json(['payment' => $payment]);
        } catch (\Exception $e) {
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }

    public function getPaymentsByLoan($loanId): JsonResponse
    {
        try {
            if (!$loanId) {
                return response()->json(['message' => 'Provide loan id'], 400);
            }

            $payments = Payment::with([
                'client:id,first_name,last_name,email,phone',
                'user:id,name,email,role',
                'loan:id,loan_amount,amount_left,interest_rate'
            ])->where('loan_id', $loanId)->get();

            if ($payments->isEmpty()) {
                return response()->json(['message' => 'No payments found for this loan'], 404);
            }

            return response()->json(['payments' => $payments]);
        } catch (\Exception $e) {
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }
}