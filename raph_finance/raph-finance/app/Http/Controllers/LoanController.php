<?php

namespace App\Http\Controllers;

use App\Models\Loan;
use App\Models\User;
use App\Models\Client;
use App\Models\Payment;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Carbon\Carbon;

class LoanController extends Controller
{
    private function calculateMonthsLeft($startDate, $repaymentTerm)
    {
        $start = Carbon::parse($startDate);
        $now = Carbon::now();
        $monthsPassed = $start->diffInMonths($now);
        return max(0, $repaymentTerm - $monthsPassed);
    }

    private function calculatePaymentAmount($loan)
    {
        if ($loan->payment_amount && $loan->payment_amount > 0) {
            return $loan->payment_amount;
        }
        $interestAmount = $loan->loan_amount * ($loan->interest_rate / 100);
        return $loan->loan_amount + $interestAmount;
    }

    public function createLoan(Request $request, $id): JsonResponse
    {
        if (!$id) {
            return response()->json(['message' => 'provide client id'], 400);
        }

        $validator = Validator::make($request->all(), [
            'loanAmount' => 'required|numeric|min:0',
            'interestRate' => 'required|numeric|min:0',
            'duration' => 'required|integer|min:1',
            'startDate' => 'required|date',
            'endDate' => 'required|date|after:startDate',
        ]);

        if ($validator->fails()) {
            return response()->json(['message' => $validator->errors()->first()], 400);
        }

        try {
            $loanAmount = $request->loanAmount;
            $interestRate = $request->interestRate;
            $duration = $request->duration;

            $rate = $interestRate / 100;
            $monthlyInterestRate = $rate / 12;

            $monthlyRepayment = ($loanAmount * $monthlyInterestRate * pow(1 + $monthlyInterestRate, $duration)) /
                               (pow(1 + $monthlyInterestRate, $duration) - 1);

            $interestAmount = $loanAmount * ($interestRate / 100);
            $paymentAmount = $loanAmount + $interestAmount;

            $newLoan = Loan::create([
                'loan_amount' => $loanAmount,
                'interest_rate' => $interestRate,
                'repayment_term' => $duration,
                'start_date' => $request->startDate,
                'end_date' => $request->endDate,
                'monthly_repayment' => $monthlyRepayment,
                'amount_left' => $paymentAmount,
                'payment_amount' => $paymentAmount,
                'client_id' => $id,
                'created_by_user_id' => Auth::id(),
            ]);

            return response()->json([
                'message' => 'loan created successfully',
                'loan' => $newLoan,
                'totalLoan' => $paymentAmount,
            ], 201);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Internal server error'], 500);
        }
    }

    public function getLoans(): JsonResponse
    {
        try {
            $loans = Loan::with(['client:id,first_name,last_name'])
                ->where('created_by_user_id', Auth::id())
                ->get();

            if ($loans->isEmpty()) {
                return response()->json(['message' => 'no loans found'], 404);
            }

            $loansWithMonthsLeft = $loans->map(function ($loan) {
                return array_merge($loan->toArray(), [
                    'monthsLeft' => $this->calculateMonthsLeft($loan->start_date, $loan->repayment_term),
                    'paymentAmount' => $this->calculatePaymentAmount($loan)
                ]);
            });

            return response()->json($loansWithMonthsLeft);
        } catch (\Exception $e) {
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }

    public function getAllLoans(): JsonResponse
    {
        try {
            $loans = Loan::with([
                'client:id,first_name,last_name',
                'user:id,name'
            ])->get();

            if ($loans->isEmpty()) {
                return response()->json(['message' => 'no loans found'], 404);
            }

            $loansWithMonthsLeft = $loans->map(function ($loan) {
                return array_merge($loan->toArray(), [
                    'monthsLeft' => $this->calculateMonthsLeft($loan->start_date, $loan->repayment_term),
                    'paymentAmount' => $this->calculatePaymentAmount($loan)
                ]);
            });

            return response()->json($loansWithMonthsLeft);
        } catch (\Exception $e) {
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }

    public function getSingleLoan($id): JsonResponse
    {
        try {
            $loan = Loan::with([
                'client:id,first_name,last_name',
                'user:id,name'
            ])->find($id);

            if (!$loan) {
                return response()->json(['message' => 'no loans found'], 404);
            }

            $loanWithMonthsLeft = array_merge($loan->toArray(), [
                'monthsLeft' => $this->calculateMonthsLeft($loan->start_date, $loan->repayment_term),
                'paymentAmount' => $this->calculatePaymentAmount($loan)
            ]);

            return response()->json(['loan' => $loanWithMonthsLeft]);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Internal server error'], 500);
        }
    }

    public function deleteLoan($id): JsonResponse
    {
        try {
            if (!$id) {
                return response()->json(['message' => 'provide loan id'], 400);
            }

            $loan = Loan::find($id);
            if (!$loan) {
                return response()->json(['message' => 'loan not found'], 404);
            }

            Payment::where('loan_id', $id)->delete();
            $loan->delete();

            return response()->json(['message' => 'loan deleted successfully']);
        } catch (\Exception $e) {
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }

    public function updateLoan(Request $request, $id): JsonResponse
    {
        $validator = Validator::make($request->all(), [
            'loanAmount' => 'sometimes|numeric|min:0',
            'interestRate' => 'sometimes|numeric|min:0',
            'repaymentTerm' => 'sometimes|integer|min:1',
            'startDate' => 'sometimes|date',
            'endDate' => 'sometimes|date',
            'amountLeft' => 'sometimes|numeric|min:0',
        ]);

        if ($validator->fails()) {
            return response()->json(['message' => $validator->errors()->first()], 500);
        }

        if (!$id) {
            return response()->json(['message' => 'Provide loan ID'], 400);
        }

        try {
            $loan = Loan::find($id);
            if (!$loan) {
                return response()->json([
                    'status' => 'fail',
                    'message' => 'Loan could not be updated'
                ], 404);
            }

            $updateData = [];
            if ($request->has('loanAmount')) {
                $updateData['loan_amount'] = $request->loanAmount;
            }
            if ($request->has('interestRate')) {
                $updateData['interest_rate'] = $request->interestRate;
            }
            if ($request->has('repaymentTerm')) {
                $updateData['repayment_term'] = $request->repaymentTerm;
            }
            if ($request->has('startDate')) {
                $updateData['start_date'] = $request->startDate;
            }
            if ($request->has('endDate')) {
                $updateData['end_date'] = $request->endDate;
            }
            if ($request->has('amountLeft')) {
                $updateData['amount_left'] = $request->amountLeft;
            }

            if ($request->has('loanAmount') && $request->has('interestRate') && $request->has('repaymentTerm')) {
                $rate = $request->interestRate / 100;
                $monthlyInterestRate = $rate / 12;
                $monthlyRepayment = ($request->loanAmount * $monthlyInterestRate * pow(1 + $monthlyInterestRate, $request->repaymentTerm)) /
                                   (pow(1 + $monthlyInterestRate, $request->repaymentTerm) - 1);
                
                $interestAmount = $request->loanAmount * ($request->interestRate / 100);
                $paymentAmount = $request->loanAmount + $interestAmount;
                
                $updateData['monthly_repayment'] = $monthlyRepayment;
                $updateData['payment_amount'] = $paymentAmount;
            }

            $loan->update($updateData);

            return response()->json([
                'message' => 'Loan updated successfully',
                'updatedLoan' => $loan->fresh(),
            ]);
        } catch (\Exception $e) {
            return response()->json(['message' => 'An error occurred while updating the loan'], 500);
        }
    }

    public function getClientLoans($clientId): JsonResponse
    {
        try {
            if (!$clientId) {
                return response()->json(['message' => 'Provide client ID'], 400);
            }

            $loans = Loan::with(['client:id,first_name,last_name'])
                ->where('client_id', $clientId)
                ->get();

            if ($loans->isEmpty()) {
                return response()->json(['message' => 'No loans found for this client'], 404);
            }

            $loansWithMonthsLeft = $loans->map(function ($loan) {
                return array_merge($loan->toArray(), [
                    'monthsLeft' => $this->calculateMonthsLeft($loan->start_date, $loan->repayment_term),
                    'paymentAmount' => $this->calculatePaymentAmount($loan)
                ]);
            });

            return response()->json($loansWithMonthsLeft);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Internal server error'], 500);
        }
    }
}