import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Index({ auth, products }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Persiapan formulir
    const { data, setData, post, processing, reset, errors } = useForm({
        name: '',
        category: '', // Akan mulai dengan pilihan kosong
    });

    // Fungsi pencarian
    const filteredProducts = products.filter(prod => 
        prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const resetRisk = (id) => {
        router.patch(route('products.reset-risk', id), {}, { 
            preserveScroll: true 
        });
    };

    const submitProduct = (e) => {
        e.preventDefault();
        post(route('products.store'), {
            onSuccess: () => {
                setIsModalOpen(false);
                reset();
            },
        });
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Manajemen Produk - Safia" />

            {/* --- JENDELA POP-UP FORMULIR TAMBAH PRODUK --- */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
                    
                    <div className="relative bg-white dark:bg-[#1f2937] w-full max-w-md rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden animate-[slideInLeft_0.2s_ease-out]">
                        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-800/50">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Tambah Produk Baru</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
                            </button>
                        </div>
                        
                        <form onSubmit={submitProduct} className="p-6 space-y-5">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Nama Produk</label>
                                <input 
                                    type="text" 
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                    placeholder="Contoh: Akses Premium 1 Bulan"
                                    className="w-full bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white transition"
                                    required
                                />
                                {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
                            </div>
                            
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Kategori Utama</label>
                                {/* --- KODE YANG DIUBAH MENJADI DROPDOWN --- */}
                                <select 
                                    value={data.category}
                                    onChange={e => setData('category', e.target.value)}
                                    className="w-full bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-lg px-4 py-2.5 text-gray-900 dark:text-white transition"
                                    required
                                >
                                    <option value="" disabled>-- Pilih Kategori Produk --</option>
                                    <option value="E-book & Dokumen">E-book & Dokumen</option>
                                    <option value="Video & Kursus Online">Video & Kursus Online</option>
                                    <option value="Aplikasi & SaaS">Aplikasi & SaaS</option>
                                    <option value="Tiket & Event">Tiket & Event</option>
                                    <option value="Layanan & Konsultasi">Layanan & Konsultasi</option>
                                    <option value="Aset Digital & Template">Aset Digital & Template</option>
                                    <option value="Barang Fisik">Barang Fisik</option>
                                    <option value="Lainnya">Lainnya</option>
                                </select>
                                {/* ---------------------------------------- */}
                                {errors.category && <div className="text-red-500 text-xs mt-1">{errors.category}</div>}
                            </div>

                            <div className="pt-4 flex justify-end gap-3 border-t border-gray-100 dark:border-gray-700">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition">
                                    Batal
                                </button>
                                <button type="submit" disabled={processing} className="px-5 py-2 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg shadow-sm transition disabled:opacity-50 flex items-center gap-2">
                                    {processing ? 'Menyimpan...' : 'Simpan Katalog'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Inventaris Produk</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Kelola status keamanan dan pantau tingkat pengembalian dana (refund) pada katalog Anda.</p>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                    <div className="relative w-full sm:w-64">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="h-5 w-5 text-gray-400 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        </div>
                        <input
                            type="text"
                            placeholder="Cari nama produk..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white dark:bg-[#1f2937] border border-gray-200 dark:border-gray-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl pl-10 pr-4 py-2.5 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition shadow-sm"
                        />
                    </div>
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-sm transition whitespace-nowrap"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"/></svg>
                        <span>Tambah Produk</span>
                    </button>
                </div>
            </div>

            <div className="bg-white dark:bg-[#1f2937] rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                <th className="px-6 py-4 font-semibold">Nama Produk</th>
                                <th className="px-6 py-4 font-semibold text-center">Total Transaksi</th>
                                <th className="px-6 py-4 font-semibold text-center">Refunds</th>
                                <th className="px-6 py-4 font-semibold text-center">Status Risiko</th>
                                <th className="px-6 py-4 font-semibold text-right">Tindakan</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700/50">
                            {filteredProducts.length > 0 ? (
                                filteredProducts.map((prod) => (
                                    <tr key={prod.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition duration-150">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="font-semibold text-gray-900 dark:text-white">{prod.name}</div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 inline-flex bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded border border-gray-200 dark:border-gray-700">{prod.category}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-gray-700 dark:text-gray-200">
                                            {prod.total_transactions}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium text-gray-700 dark:text-gray-200">
                                            <span className={`${prod.refunds > 5 ? 'text-amber-500 dark:text-amber-400' : 'text-gray-500 dark:text-gray-400'}`}>
                                                {prod.refunds}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex flex-col items-center justify-center gap-1">
                                                <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold border ${
                                                    prod.risk_level === 'Low' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50' : 
                                                    prod.risk_level === 'High' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800/50' : 
                                                    'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/50'
                                                }`}>
                                                    {prod.risk_level === 'High' ? (
                                                        <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                                                    ) : null}
                                                    {prod.risk_level}
                                                </span>
                                                {(prod.suspicious_access === 1 || prod.suspicious_access === true) ? (
                                                    <div className="text-[10px] text-red-600 dark:text-red-500 font-semibold text-center mt-1">Akses Tidak Wajar Terdeteksi!</div>
                                                ) : null}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right">
                                            {(prod.risk_level === 'High' || prod.suspicious_access === 1 || prod.suspicious_access === true) ? (
                                                <button 
                                                    onClick={() => resetRisk(prod.id)} 
                                                    className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-white bg-emerald-50 dark:bg-emerald-900/20 hover:bg-emerald-100 dark:hover:bg-emerald-600 border border-emerald-200 dark:border-emerald-800/50 px-3 py-1.5 rounded-md transition"
                                                >
                                                    Pulihkan ke Aman
                                                </button>
                                            ) : (
                                                <span className="text-xs text-gray-500 dark:text-gray-600 font-medium italic">Aman Terkendali</span>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                        Tidak ada produk yang ditemukan.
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