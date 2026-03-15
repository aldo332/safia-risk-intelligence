import React, { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import ApplicationLogo from '@/Components/ApplicationLogo'; // Pastikan Anda sudah membuat file ini

export default function AuthenticatedLayout({ user, children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    // Memori Mode Malam
    const [isDarkMode, setIsDarkMode] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('theme');
            return saved !== null ? saved === 'dark' : true;
        }
        return true;
    });

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDarkMode]);

    // FUNGSI PAKSA PINDAH HALAMAN
    const navigateTo = (url) => {
        setIsSidebarOpen(false);
        // Memberi jeda sedikit agar animasi tutup sidebar terlihat sebelum pindah
        setTimeout(() => {
            window.location.href = url;
        }, 150);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-200">
            
            <style>{`
                @keyframes slideInLeft {
                    from { transform: translateX(-100%); }
                    to { transform: translateX(0); }
                }
                .animate-slide-in {
                    animation: slideInLeft 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
            `}</style>

            {/* --- SIDEBAR MENU SLIDE --- */}
            {isSidebarOpen && (
                <div className="fixed inset-0 z-[100] flex">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
                    
                    <div className="relative w-64 max-w-xs bg-white dark:bg-[#1f2937] border-r border-gray-200 dark:border-gray-700 h-full shadow-2xl flex flex-col animate-slide-in">
                        <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-[#111827]/50">
                            <div className="flex items-center gap-3">
                                {/* LOGO DI SIDEBAR */}
                                <ApplicationLogo className="w-7 h-7 text-emerald-500 fill-current" />
                                <span className="font-bold text-gray-900 dark:text-white text-lg tracking-tight">Menu Safia</span>
                            </div>
                            <button onClick={() => setIsSidebarOpen(false)} className="p-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
                            </button>
                        </div>
                        
                        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
                            {/* Tombol Navigasi dengan Fungsi Paksa */}
                            <button 
                                onClick={() => navigateTo('/dashboard')} 
                                className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white rounded-xl font-semibold transition text-left"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                                Dasbor Utama
                            </button>
                            
                            <button 
                                onClick={() => navigateTo('/transactions')} 
                                className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white rounded-xl font-semibold transition text-left"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                Manajemen Transaksi
                            </button>
                            
                            <button 
                                onClick={() => navigateTo('/products')} 
                                className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white rounded-xl font-semibold transition text-left"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                                Inventaris Produk
                            </button>
                        </nav>
                    </div>
                </div>
            )}

            {/* --- HEADER --- */}
            <header className="bg-white dark:bg-[#1f2937] border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
                <div className="flex items-center gap-4">
                    <button onClick={() => setIsSidebarOpen(true)} className="p-2.5 rounded-xl bg-gray-50 dark:bg-[#111827] border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-emerald-500 transition focus:outline-none">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16"/></svg>
                    </button>
                    <div className="w-px h-6 bg-gray-300 dark:bg-gray-700 hidden sm:block"></div>
                    
                    {/* LOGO DI NAVBAR ATAS */}
                    <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition">
                        <ApplicationLogo className="w-8 h-8 text-emerald-500 fill-current" />
                        <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">Safia</h1>
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                        {isDarkMode ? <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"/></svg> : <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/></svg>}
                    </button>

                    <div className="relative ml-2 pl-4 border-l border-gray-200 dark:border-gray-700">
                        <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="flex items-center gap-2 hover:opacity-80 transition focus:outline-none">
                            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-gray-900 font-bold text-sm">
                                {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
                            </div>
                            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                        </button>

                        {isProfileOpen && (
                            <div className="absolute right-0 mt-3 w-48 bg-white dark:bg-[#1f2937] border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg z-50 py-2 overflow-hidden">
                                <Link href={route('profile.edit')} className="block px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition">Pengaturan Akun</Link>
                                <div className="border-t border-gray-100 dark:border-gray-700 mt-1 pt-1">
                                    <Link href={route('logout')} method="post" as="button" className="block w-full text-left px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition">Logout</Link>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 pt-8 pb-12">
                {children}
            </main>
        </div>
    );
}
