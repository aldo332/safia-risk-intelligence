<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create([
            'name' => 'Admin Safia',
            'email' => 'admin@test.com',
        ]);

        $this->call([
            ProductSeeder::class,
            TransactionSeeder::class,
        ]);
    }
}