<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->string('password');
            $table->string('role'); // 'entrepreneur' or 'investor'
            $table->string('avatarUrl')->nullable();
            $table->text('bio')->nullable();
            $table->boolean('isOnline')->default(false);

            // Entrepreneur fields
            $table->string('startupName')->nullable();
            $table->text('pitchSummary')->nullable();
            $table->string('fundingNeeded')->nullable();
            $table->string('industry')->nullable();
            $table->string('location')->nullable();
            $table->integer('foundedYear')->nullable();
            $table->integer('teamSize')->nullable();

            // Investor fields
            $table->text('investmentInterests')->nullable(); // Store JSON array
            $table->text('investmentStage')->nullable();     // Store JSON array
            $table->text('portfolioCompanies')->nullable();   // Store JSON array
            $table->integer('totalInvestments')->default(0);
            $table->string('minimumInvestment')->nullable();
            $table->string('maximumInvestment')->nullable();

            $table->rememberToken();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('users');
    }
};
