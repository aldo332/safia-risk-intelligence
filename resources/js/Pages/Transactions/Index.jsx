import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index({ auth, transactions }) {
    // State untuk Filter Interaktif (Semua vs Berisiko)
    const [filterStatus, setFilterStatus] = useState('All');

    // Fungsi untuk menyaring data berdasarkan pilihan dropdown
    const filteredTransactions = transactions.filter(trx => {
        if (filterStatus === 'All') return true;
        if (filterStatus === 'Berisiko') return trx.status === 'Ditandai';
        return trx.status === filterStatus;
    });

    // Fungsi menekan tombol "Tandai Aman"
    const markAsSafe = (id) => {
        router.patch(route('transactions.mark-safe', id), {}, { 
            preserveScroll: true 
        });
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Pemantauan Transaksi - Safia" />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Pemantauan Transaksi</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Lacak aliran dana dan intervensi transaksi yang terindikasi kecurangan (fraud).</p>
                </div>
                
                {/* --- FITUR INTERAKTIF: FILTER RISIKO --- */}
                <div className="w-full md:w-auto">
                    <select 
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="w-full bg-white dark:bg-[#1f2937] border border-gray-200 dark:border-gray-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-gray-900 dark:text-white transition shadow-sm font-medium"
                    >
                       <option value="All">Semua Transaksi</option>
                        <option value="Berisiko">Perlu Ditinjau (Risiko Tinggi)</option>
                        <option value="Sukses">Telah Terverifikasi (Aman)</option>
                    </select>
                </div>
            </div>

            <div className="bg-white dark:bg-[#1f2937] rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                <th className="px-6 py-4 font-semibold">Kode TRX</th>
                                <th className="px-6 py-4 font-semibold">Pembeli</th>
                                <th className="px-6 py-4 font-semibold text-right">Nominal</th>
                                <th className="px-6 py-4 font-semibold text-center">Status & Risiko</th>
                                <th className="px-6 py-4 font-semibold text-right">Tindakan Review</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
                            {filteredTransactions.length > 0 ? (
                                filteredTransactions.map((trx) => {
                                    // Logika Visual: Jika status "Ditandai", jadikan merah menyala!
                                    const isFraud = trx.status === 'Ditandai';

                                    return (
                                        <tr key={trx.id} className={`transition duration-150 ${isFraud ? 'bg-red-50/50 dark:bg-red-900/10 hover:bg-red-50 dark:hover:bg-red-900/20' : 'hover:bg-gray-50 dark:hover:bg-gray-800/30'}`}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                                                {trx.transaction_code || `#TRX-${trx.id}000`}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                                                {trx.buyer_name}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-bold text-gray-900 dark:text-white">
                                                Rp {new Intl.NumberFormat('id-ID').format(trx.amount)}
                                            </td>
                                            
                                            {/* --- STATUS INDIKATOR --- */}
                                            <td className="px-6 py-4 whitespace-nowrap text-center flex flex-col items-center justify-center gap-1">
                                                {isFraud ? (
                                                    <>
                                                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold border bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800/50">
                                                            <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                                                            Tahan & Review
                                                        </span>
                                                        <span className="text-[10px] font-semibold text-red-600 dark:text-red-500">Risiko Tinggi!</span>
                                                    </>
                                                ) : (
                                                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold border bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50">
                                                        Aman (Sukses)
                                                    </span>
                                                )}
                                            </td>

                                            {/* --- TOMBOL AKSI INVESTIGASI --- */}
                                            <td className="px-6 py-4 whitespace-nowrap text-right">
                                                {isFraud ? (
                                                    <button 
                                                        onClick={() => markAsSafe(trx.id)}
                                                        className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-white bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-600 border border-blue-200 dark:border-blue-800/50 px-3 py-1.5 rounded-md transition"
                                                    >
                                                        Tandai Aman
                                                    </button>
                                                ) : (
                                                    <span className="text-xs text-gray-400 dark:text-gray-500 italic">Terverifikasi</span>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                        Tidak ada transaksi yang cocok dengan filter.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}