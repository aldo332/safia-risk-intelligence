<?php

namespace Database\Seeders;

use App\Models\Transaction;
use Illuminate\Database\Seeder;

class TransactionSeeder extends Seeder
{
    public function run(): void
    {
        // Data transaksi simulasi
        Transaction::create(['product_id' => 1, 'buyer_name' => 'Ahmad Fadhil', 'amount' => 299000, 'status' => 'Sukses', 'transaction_code' => '#TRX-8492', 'created_at' => now()->subMinutes(5)]);
        Transaction::create(['product_id' => 2, 'buyer_name' => 'Siti Nurhaliza', 'amount' => 149000, 'status' => 'Sukses', 'transaction_code' => '#TRX-8491', 'created_at' => now()->subMinutes(12)]);
        Transaction::create(['product_id' => 4, 'buyer_name' => 'Budi Santoso', 'amount' => 499000, 'status' => 'Ditandai', 'transaction_code' => '#TRX-8490', 'created_at' => now()->subMinutes(18)]);
        Transaction::create(['product_id' => 3, 'buyer_name' => 'Eko Prasetyo', 'amount' => 1299000, 'status' => 'Ditandai', 'transaction_code' => '#TRX-8488', 'created_at' => now()->subMinutes(32)]);
        Transaction::create(['product_id' => 1, 'buyer_name' => 'Diana Putri', 'amount' => 299000, 'status' => 'Pending', 'transaction_code' => '#TRX-8489', 'created_at' => now()->subMinutes(25)]);
    }
}