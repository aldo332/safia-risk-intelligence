<?php

use App\Http\Controllers\ProfileController;
use App\Models\Product;
use App\Models\Transaction;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use Inertia\Inertia;

// ====================================================================
// 1. HALAMAN DEPAN
// ====================================================================
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// ====================================================================
// GRUP RUTE TERLINDUNGI (Wajib Login & Terverifikasi)
// ====================================================================
Route::middleware(['auth', 'verified'])->group(function () {
    
    // --- DASBOR UTAMA (MESIN AI DIKEMBALIKAN) ---
    Route::get('/dashboard', function () {
        // 1. Hitung Angka Utama
        $totalRevenue = Transaction::where('status', 'Sukses')->sum('amount');
        $formattedRevenue = 'Rp ' . number_format($totalRevenue, 0, ',', '.'); 
        $riskyTransactions = Transaction::where('status', 'Ditandai')->count();
        $licenseViolations = Product::where('suspicious_access', true)->count();

        $totalTx = Transaction::count() ?: 1; // Mencegah error pembagian nol
        $securityScore = max(0, 100 - round((($riskyTransactions / $totalTx) * 100) * 2));

        // 2. Kalkulasi Distribusi Risiko (%)
        $totalProducts = Product::count() ?: 1;
        $totalProductTx = Product::sum('total_transactions') ?: 1;
        
        $riskDistribution = [
            'fraud' => round(($riskyTransactions / $totalTx) * 100),
            'chargebacks' => round((Product::sum('refunds') / $totalProductTx) * 100),
            'accountSharing' => round(($licenseViolations / $totalProducts) * 100),
            'failures' => round((Transaction::where('status', 'Pending')->count() / $totalTx) * 100)
        ];

        // 3. Mesin Rekomendasi AI Otomatis
        $aiInsights = [];

        // Insight A: Skor Keseluruhan
        if ($securityScore >= 80) {
            $aiInsights[] = ['type' => 'success', 'title' => 'Ekosistem Terlindungi', 'desc' => "Skor keamanan Anda sangat baik ({$securityScore}/100). Sistem otomatis berhasil menjaga kesehatan pendapatan."];
        } else {
            $aiInsights[] = ['type' => 'warning', 'title' => 'Peringatan Keamanan', 'desc' => "Skor keamanan turun ke {$securityScore}/100. Terdapat peningkatan aktivitas anomali di ekosistem."];
        }

        // Insight B: Deteksi Transaksi
        if ($riskyTransactions > 0) {
            $aiInsights[] = ['type' => 'danger', 'title' => 'Transaksi Berisiko Ditemukan', 'desc' => "Terdapat {$riskyTransactions} transaksi yang tertahan dan ditandai oleh sistem proteksi. Memerlukan peninjauan manual segera."];
        } else {
            $aiInsights[] = ['type' => 'info', 'title' => 'Pola Transaksi Bersih', 'desc' => "Tidak ada aktivitas fraud yang terdeteksi. Pola pembayaran berjalan normal."];
        }

        // Insight C: Evaluasi Produk
        $problemProduct = Product::orderByDesc('refunds')->first();
        if ($problemProduct && $problemProduct->refunds > 0) {
            $aiInsights[] = ['type' => 'warning', 'title' => 'Lonjakan Refund Produk', 'desc' => "Produk '{$problemProduct->name}' menyumbang {$problemProduct->refunds} permintaan refund. Coba evaluasi kembali materi produk tersebut."];
        }

        // Insight D: Pembagian Akun
        if ($licenseViolations > 0) {
            $aiInsights[] = ['type' => 'danger', 'title' => 'Pembagian Akun Ilegal', 'desc' => "{$licenseViolations} produk memicu alarm pembagian lisensi massal (Account Sharing). IP tidak wajar telah dicatat."];
        }

        // 4. Ambil Transaksi Terbaru
        $recentTransactions = Transaction::with('product')
            ->latest()->take(3)->get()->map(function($trx) {
                return [
                    'id' => $trx->id,
                    'buyer_name' => $trx->buyer_name,
                    'product_name' => $trx->product->name ?? 'Produk Umum',
                    'amount' => 'Rp ' . number_format($trx->amount, 0, ',', '.'),
                    'status' => $trx->status,
                    'transaction_code' => $trx->transaction_code,
                    'time_ago' => $trx->created_at->diffForHumans(),
                ];
            });

        return Inertia::render('Dashboard', [
            'stats' => [
                'securityScore' => $securityScore,
                'riskyTransactions' => $riskyTransactions,
                'revenue' => $formattedRevenue,
                'licenseViolations' => $licenseViolations,
                'riskDistribution' => $riskDistribution,
                'aiInsights' => $aiInsights,
            ],
            'recentTransactions' => $recentTransactions,
        ]);
    })->name('dashboard');

    // --- MANAJEMEN TRANSAKSI ---
    Route::get('/transactions', function () {
        $transactions = Transaction::orderBy('created_at', 'desc')->get();
        return Inertia::render('Transactions/Index', [
            'transactions' => $transactions
        ]);
    })->name('transactions');

    Route::patch('/transactions/{transaction}/mark-safe', function (Request $request, Transaction $transaction) {
        $transaction->update(['status' => 'Sukses']);
        return back();
    })->name('transactions.mark-safe');

    Route::patch('/transactions/{transaction}/status', function (Request $request, Transaction $transaction) {
        $request->validate(['status' => 'required|string|in:Sukses,Ditolak,Ditandai']);
        $transaction->update(['status' => $request->status]);
        return back();
    })->name('transactions.update-status');

    // --- MANAJEMEN PRODUK ---
    Route::get('/products', function () {
        $products = Product::orderBy('name')->get()->map(function($prod) {
            return [
                'id' => $prod->id,
                'name' => $prod->name,
                'category' => $prod->category,
                'total_transactions' => $prod->total_transactions,
                'refunds' => $prod->refunds,
                'suspicious_access' => $prod->suspicious_access,
                'risk_level' => $prod->risk_level,
            ];
        });

        return Inertia::render('Products/Index', [
            'products' => $products
        ]);
    })->name('products');

    Route::patch('/products/{product}/reset-risk', function (Request $request, Product $product) {
        $product->update([
            'suspicious_access' => false,
            'risk_level' => 'Low'
        ]);
        return back();
    })->name('products.reset-risk');

    Route::post('/products', function (Request $request) {
        $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'required|string|max:255',
        ]);

        Product::create([
            'name' => $request->name,
            'category' => $request->category,
            'total_transactions' => 0,
            'refunds' => 0,
            'suspicious_access' => false,
            'risk_level' => 'Low',
        ]);
        return back();
    })->name('products.store');
});

// ====================================================================
// GRUP RUTE PROFIL PENGGUNA
// ====================================================================
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';