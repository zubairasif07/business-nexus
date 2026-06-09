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
        Schema::create('collaboration_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('investorId')->constrained('users')->onDelete('cascade');
            $table->foreignId('entrepreneurId')->constrained('users')->onDelete('cascade');
            $table->text('message');
            $table->string('status')->default('pending'); // 'pending', 'accepted', 'rejected'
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
        Schema::dropIfExists('collaboration_requests');
    }
};
