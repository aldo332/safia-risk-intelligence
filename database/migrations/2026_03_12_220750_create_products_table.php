<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('category'); 
            $table->integer('total_transactions')->default(0);
            $table->integer('refunds')->default(0);
            $table->boolean('suspicious_access')->default(false); 
            $table->enum('risk_level', ['Low', 'Medium', 'High'])->default('Low');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};