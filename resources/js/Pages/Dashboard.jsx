import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Dashboard({ auth, stats, recentTransactions }) {
    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Dashboard Safia" />
            
            <div className="space-y-6">
                {/* 1. TOP METRICS CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col justify-between">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Skor Keamanan</h3>
                            <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                        </div>
                        <div className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">{stats?.securityScore ?? 100}/100</div>
                        <div className="text-xs text-emerald-500 flex items-center gap-1">Real-time index</div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col justify-between">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Transaksi Berisiko</h3>
                            <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                        </div>
                        <div className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">{stats?.riskyTransactions || 0}</div>
                        <div className="text-xs text-red-500 flex items-center gap-1">Butuh peninjauan</div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col justify-between">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Pendapatan Bersih</h3>
                            <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                        </div>
                        <div className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">{stats?.revenue || 'Rp 0'}</div>
                        <div className="text-xs text-emerald-500 flex items-center gap-1">Total transaksi sukses</div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-5 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm flex flex-col justify-between">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Produk Berisiko</h3>
                            <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                        </div>
                        <div className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">{stats?.licenseViolations || 0}</div>
                        <div className="text-xs text-amber-500 flex items-center gap-1">Anomali akses produk</div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Left Column: AI Insights */}
                    <div className="w-full lg:w-2/3 space-y-6">
                        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
                            <div className="p-5 border-b border-gray-100 dark:border-gray-700">
                                <h2 className="text-lg font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                                    <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>
                                    Insights & Rekomendasi AI
                                </h2>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Analisis otomatis berdasarkan data database terbaru</p>
                            </div>
                            
                            <div className="divide-y divide-gray-100 dark:divide-gray-700">
                                {stats?.aiInsights && stats.aiInsights.length > 0 ? (
                                    stats.aiInsights.map((insight, idx) => {
                                        let badgeColor = 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
                                        let iconColor = 'text-blue-500';
                                        let titleColor = 'text-gray-900 dark:text-gray-100';
                                        let badgeText = 'Info';
                                        let iconSvg = <svg className={`w-5 h-5 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>;

                                        if (insight.type === 'success') {
                                            badgeColor = 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
                                            iconColor = 'text-emerald-500';
                                            badgeText = 'Aman';
                                            iconSvg = <svg className={`w-5 h-5 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>;
                                        } else if (insight.type === 'warning') {
                                            badgeColor = 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
                                            iconColor = 'text-amber-500';
                                            badgeText = 'Perhatian';
                                            iconSvg = <svg className={`w-5 h-5 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>;
                                        } else if (insight.type === 'danger') {
                                            badgeColor = 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
                                            iconColor = 'text-red-500';
                                            titleColor = 'text-red-600 dark:text-red-400';
                                            badgeText = 'Urgent';
                                            iconSvg = <svg className={`w-5 h-5 ${iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>;
                                        }

                                        return (
                                            <div key={idx} className="p-5 hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                                                <div className="flex justify-between items-start mb-2">
                                                    <div className="flex gap-2 items-center">
                                                        {iconSvg}
                                                        <h3 className={`font-semibold ${titleColor}`}>{insight.title}</h3>
                                                    </div>
                                                    <span className={`text-xs px-2 py-1 rounded-md font-medium ${badgeColor}`}>{badgeText}</span>
                                                </div>
                                                <p className="text-sm text-gray-600 dark:text-gray-400 ml-7 mb-1">{insight.desc}</p>
                                                {insight.type === 'danger' && (
                                                    <Link href={route('transactions')} className="text-sm font-medium text-gray-900 dark:text-gray-100 ml-7 hover:underline">Lihat Detail & Tindakan →</Link>
                                                )}
                                            </div>
                                        );
                                    })
                                ) : (
                                    <div className="p-5 text-sm text-gray-500">Memuat analisis AI...</div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Risk Monitoring */}
                    <div className="w-full lg:w-1/3">
                        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm p-5">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-6">
                                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                                Distribusi Risiko
                            </h2>

                            <div className="space-y-6">
                                <div>
                                    <div className="flex justify-between items-center mb-1">
                                        <div className="flex items-center gap-2">
                                            <span className="font-semibold text-sm text-gray-800 dark:text-gray-200">Indikator Fraud</span>
                                        </div>
                                        <span className="text-sm font-bold text-emerald-500 dark:text-emerald-400">{stats?.riskDistribution?.fraud || 0}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mb-1.5">
                                        <div className="bg-emerald-400 h-1.5 rounded-full" style={{ width: `${stats?.riskDistribution?.fraud || 0}%` }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between items-center mb-1">
                                        <div className="flex items-center gap-2">
                                            <span className="font-semibold text-sm text-gray-800 dark:text-gray-200">Refunds / Chargebacks</span>
                                        </div>
                                        <span className="text-sm font-bold text-amber-500 dark:text-amber-400">{stats?.riskDistribution?.chargebacks || 0}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mb-1.5">
                                        <div className="bg-amber-400 h-1.5 rounded-full" style={{ width: `${stats?.riskDistribution?.chargebacks || 0}%` }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between items-center mb-1">
                                        <div className="flex items-center gap-2">
                                            <span className="font-semibold text-sm text-gray-800 dark:text-gray-200">Pembagian Akun Ilegal</span>
                                        </div>
                                        <span className="text-sm font-bold text-red-500 dark:text-red-400">{stats?.riskDistribution?.accountSharing || 0}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mb-1.5">
                                        <div className="bg-red-500 h-1.5 rounded-full" style={{ width: `${stats?.riskDistribution?.accountSharing || 0}%` }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Transaksi Terbaru */}
                <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Transaksi Terbaru</h2>
                        </div>
                    </div>
                    <div className="divide-y divide-gray-100 dark:divide-gray-700">
                        {recentTransactions && recentTransactions.length > 0 ? (
                            recentTransactions.map((trx) => (
                                <div key={trx.id} className="p-5 flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                                    <div className="flex items-start gap-3">
                                        <svg className="w-5 h-5 text-gray-400 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/></svg>
                                        <div>
                                            <h4 className="font-semibold text-gray-900 dark:text-gray-100">{trx.buyer_name}</h4>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">{trx.product_name}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold text-gray-900 dark:text-white">{trx.amount}</div>
                                        <div className={`text-xs font-medium my-1 ${trx.status === 'Sukses' ? 'text-emerald-500 dark:text-emerald-400' : trx.status === 'Ditandai' ? 'text-red-700 bg-red-100 dark:bg-red-900/30 dark:text-red-400 px-2 py-0.5 rounded inline-block' : 'text-amber-500 dark:text-amber-400'}`}>
                                            {trx.status}
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="p-8 text-center text-gray-500">Belum ada data transaksi.</div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}