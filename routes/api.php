<?php



use Illuminate\Http\Request;

use Illuminate\Support\Facades\Route;

use App\Models\Transaction;

use App\Models\Product;



/*

|--------------------------------------------------------------------------

| SAFIA WEBHOOK RECEIVER

|--------------------------------------------------------------------------

| URL ini (contoh: localhost:8000/api/safia-webhook) nantinya yang akan

| dipasang di pengaturan Webhook Mayar, Stripe, dll.

*/



Route::post('/safia-webhook', function (Request $request) {

    // 1. Tangkap data yang dikirim oleh Gateway Pembayaran (Mayar/Stripe)

    $amount = $request->input('amount', 0);

    $buyerName = $request->input('buyer_name', 'Pembeli Anonim');

    $productId = $request->input('product_id', 1);



    // 2. Mesin Analisis Safia (Logika Deteksi Fraud Sederhana)

    $status = 'Sukses';

    $isFraud = false;



    // ATURAN KEAMANAN: Jika ada transaksi di atas Rp 1.000.000,

    // sistem Safia akan otomatis menahan & menandai transaksi tersebut.

    if ($amount >= 1000000) {

        $status = 'Ditandai';

        $isFraud = true;

    }



    // 3. Catat ke Database Safia

    $transaction = Transaction::create([

        'product_id' => $productId,

        'buyer_name' => $buyerName,

        'amount' => $amount,

        'status' => $status,

        'transaction_code' => '#TRX-' . rand(10000, 99999), // Generate kode unik

    ]);



    // 4. Update riwayat keamanan Produk terkait

    $product = Product::find($productId);

    if ($product) {

        $product->increment('total_transactions');

       

        // Jika terdeteksi fraud, naikkan level risiko produk tersebut

        if ($isFraud) {

            $product->update([

                'suspicious_access' => true,

                'risk_level' => 'High'

            ]);

        }

    }



    // 5. Beri respons sukses kembali ke server pengirim (Mayar)

    return response()->json([

        'status' => 'success',

        'message' => 'Data berhasil ditangkap dan dianalisis oleh Safia.',

        'data' => $transaction

    ], 200);


    
});