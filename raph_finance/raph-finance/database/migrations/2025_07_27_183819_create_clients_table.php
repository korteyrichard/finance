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
        Schema::create('clients', function (Blueprint $table) {
            $table->uuid('clientId')->primary();
            $table->string('firstName');
            $table->string('lastName');
            $table->date('dateOfBirth');
            $table->string('gender');
            $table->string('idNumber');
            $table->string('email')->unique();
            $table->string('phone');
            $table->string('address');
            $table->foreignUuid('createdByUserId')->references('userId')->on('users');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('clients');
    }
};
