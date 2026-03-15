<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        Product::create(['name' => 'Kursus Premium - Full Stack', 'category' => 'Course', 'total_transactions' => 150, 'refunds' => 2, 'suspicious_access' => false, 'risk_level' => 'Low']);
        Product::create(['name' => 'E-book Digital Marketing', 'category' => 'E-book', 'total_transactions' => 320, 'refunds' => 5, 'suspicious_access' => false, 'risk_level' => 'Low']);
        Product::create(['name' => 'SaaS Subscription - Pro', 'category' => 'SaaS', 'total_transactions' => 45, 'refunds' => 12, 'suspicious_access' => true, 'risk_level' => 'High']);
        Product::create(['name' => 'Event: Webinar AI', 'category' => 'Event', 'total_transactions' => 85, 'refunds' => 8, 'suspicious_access' => true, 'risk_level' => 'Medium']);
    }
}