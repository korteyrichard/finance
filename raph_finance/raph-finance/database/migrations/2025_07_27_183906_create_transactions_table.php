<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('transactions', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('paymentId')->references('id')->on('payments');
            $table->date('transactionDate');
            $table->float('amount');
            $table->enum('type', ['LOAN_PAYMENT', 'DEPOSIT', 'WITHDRAWAL']);
            $table->foreignUuid('createdByUserId')->references('userId')->on('users');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
