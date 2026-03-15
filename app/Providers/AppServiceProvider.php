<?php

namespace App\Providers;

use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\URL; // Baris baru: Import URL facade

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);

        // Baris baru: Memaksa Laravel menggunakan HTTPS (Sangat penting untuk Ngrok)
        if ($this->app->environment('local')) {
            URL::forceScheme('https');
        }
    }
}
