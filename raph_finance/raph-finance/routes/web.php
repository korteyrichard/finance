<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\ClientController;
use App\Http\Controllers\LoanController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\UserController;

Route::get('/', function () {
    return redirect()->route('dashboard');
})->middleware('auth');

Route::get('/', function () {
    return redirect()->route('login');
})->middleware('guest')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    // Dashboard main route
    Route::get('dashboard', function () {
        return Inertia::render('Dashboard', [
            'component' => 'DashboardContent',
        ]);
    })->name('dashboard');

    // User routes
    Route::get('dashboard/users', function () {
        return Inertia::render('Dashboard', [
            'component' => 'Users',
        ]);
    })->name('dashboard.users');
    
    Route::get('dashboard/users/{id}', function ($id) {
        return Inertia::render('Dashboard', [
            'component' => 'SingleUser',
            'userId' => $id,
        ]);
    })->name('dashboard.users.show');
    
    Route::get('dashboard/users/{id}/clients', function ($id) {
        return Inertia::render('Dashboard', [
            'component' => 'SingleUserClients',
            'userId' => $id,
        ]);
    })->name('dashboard.users.clients');

    // Client routes
    Route::get('dashboard/clients', function () {
        return Inertia::render('Dashboard', [
            'component' => 'Clients',
        ]);
    })->name('dashboard.clients');
    
    Route::get('dashboard/clients/{clientId}', function ($clientId) {
        return Inertia::render('Dashboard', [
            'component' => 'SingleClientPage',
            'clientId' => $clientId,
        ]);
    })->name('dashboard.clients.show');
    
    Route::get('dashboard/clients/{clientId}/loans', function ($clientId) {
        return Inertia::render('Dashboard', [
            'component' => 'ClientsLoanPage',
            'clientId' => $clientId,
        ]);
    })->name('dashboard.clients.loans');
    
    Route::get('dashboard/admin/clients', function () {
        return Inertia::render('Dashboard', [
            'component' => 'AllClients',
        ]);
    })->name('dashboard.admin.clients');

    // Loan routes
    Route::get('dashboard/loans', function () {
        return Inertia::render('Dashboard', [
            'component' => 'LoansPage',
        ]);
    })->name('dashboard.loans');
    
    Route::get('dashboard/loans/{loanId}', function ($loanId) {
        return Inertia::render('Dashboard', [
            'component' => 'SingleLoanPage',
            'loanId' => $loanId,
        ]);
    })->name('dashboard.loans.show');
    
    Route::get('dashboard/admin/loans', function () {
        return Inertia::render('Dashboard', [
            'component' => 'AllLoansPage',
        ]);
    })->name('dashboard.admin.loans');
    
    Route::get('dashboard/admin/loans/{loanId}', function ($loanId) {
        return Inertia::render('Dashboard', [
            'component' => 'AdminSingleLoanPage',
            'loanId' => $loanId,
        ]);
    })->name('dashboard.admin.loans.show');

    // Payment routes
    Route::get('dashboard/payments', function () {
        return Inertia::render('Dashboard', [
            'component' => 'PaymentsPage',
        ]);
    })->name('dashboard.payments');
    
    Route::get('dashboard/payments/{paymentId}', function ($paymentId) {
        return Inertia::render('Dashboard', [
            'component' => 'SinglePayment',
            'paymentId' => $paymentId,
        ]);
    })->name('dashboard.payments.show');
    
    Route::get('dashboard/admin/payments', function () {
        return Inertia::render('Dashboard', [
            'component' => 'AdminPaymentsPage',
        ]);
    })->name('dashboard.admin.payments');
    
    Route::get('dashboard/admin/payments/{paymentId}', function ($paymentId) {
        return Inertia::render('Dashboard', [
            'component' => 'AdminSinglePayment',
            'paymentId' => $paymentId,
        ]);
    })->name('dashboard.admin.payments.show');

    // Logs route
    Route::get('dashboard/logs', function () {
        return Inertia::render('Dashboard', [
            'component' => 'LogsSection',
        ]);
    })->name('dashboard.logs');
});



Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('clients', ClientController::class);
    Route::apiResource('loans', LoanController::class);
    Route::apiResource('payments', PaymentController::class);
    Route::apiResource('transactions', TransactionController::class);
    Route::get('/auth/me', [UserController::class, 'me']);
    Route::apiResource('users', UserController::class);
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
