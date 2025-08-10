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
        Schema::create('loans', function (Blueprint $table) {
            $table->uuid('loanId')->primary();
            $table->foreignUuid('clientId')->references('clientId')->on('clients');
            $table->float('loanAmount');
            $table->float('interestRate');
            $table->integer('repaymentTerm');
            $table->float('monthlyRepayment');
            $table->date('startDate');
            $table->date('endDate');
            $table->foreignUuid('createdByUserId')->references('userId')->on('users');
            $table->decimal('amountLeft', 10, 2)->default(0.00);
            $table->decimal('paymentAmount', 10, 2)->default(0.00);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('loans');
    }
};
