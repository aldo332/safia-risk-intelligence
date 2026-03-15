import React, { useState, useEffect, useRef } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { Transition } from '@headlessui/react';

export default function Edit({ mustVerifyEmail, status }) {
    const user = usePage().props.auth.user;
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('profile'); // State untuk Tab Navigasi

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#111827] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300 pb-20 relative overflow-hidden">
            <Head title="Pengaturan Akun - Safia" />

            {/* Latar Belakang Cahaya Premium (Hanya terlihat di mode gelap) */}
            <div className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-emerald-600/10 blur-[120px] rounded-full pointer-events-none hidden dark:block"></div>

            {/* --- NAVBAR EKSKLUSIF --- */}
            <header className="bg-white dark:bg-[#1f2937] border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex justify-between items-center transition-colors duration-300 sticky top-0 z-50 shadow-sm">
                <div className="flex items-center gap-4">
                    <Link href={route('dashboard')} className="flex items-center gap-3 group">
                        <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:bg-slate-200 dark:group-hover:bg-slate-700 transition">
                            <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-slate-900 dark:text-white leading-tight group-hover:text-emerald-500 transition">Kembali ke Dashboard</h1>
                        </div>
                    </Link>
                </div>
                <div className="flex items-center gap-5">
                    {/* Dark Mode Toggle */}
                    <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition text-slate-500 dark:text-slate-400">
                        {isDarkMode ? (
                            <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"/></svg>
                        ) : (
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/></svg>
                        )}
                    </button>
                    {/* User Menu */}
                    <div className="relative ml-2 pl-5 border-l border-slate-200 dark:border-slate-700">
                        <button onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)} className="flex items-center gap-3 hover:opacity-80 transition focus:outline-none">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-slate-900 dark:text-white">{user.name}</p>
                            </div>
                            <div className="w-9 h-9 rounded-full bg-emerald-500 flex items-center justify-center text-[#111827] font-bold text-sm shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                        </button>

                        {isProfileMenuOpen && (
                            <div className="absolute right-0 mt-4 w-48 bg-white dark:bg-[#1f2937] border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50 py-2 overflow-hidden">
                                <Link href={route('logout')} method="post" as="button" className="block w-full text-left px-5 py-3 text-sm text-red-600 dark:text-red-400 font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition">
                                    Log out dari Safia
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* --- MAIN CONTENT (Layout 2 Kolom) --- */}
            <main className="max-w-6xl mx-auto px-6 pt-14 relative z-10">
                
                <div className="mb-10">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Pengaturan Ekosistem</h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-base">Kelola profil personal, kredensial keamanan, dan akses data merchant Anda.</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-10">
                    
                    {/* Kolom Kiri: Menu Tab Navigasi */}
                    <aside className="w-full lg:w-1/4 flex flex-col gap-2">
                        <button 
                            onClick={() => setActiveTab('profile')}
                            className={`flex items-center gap-3 px-5 py-4 rounded-xl text-sm font-bold transition-all duration-200 text-left ${activeTab === 'profile' ? 'bg-white dark:bg-[#1f2937] text-emerald-600 dark:text-emerald-400 shadow-sm border border-slate-200 dark:border-slate-700' : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50'}`}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                            Informasi Profil
                        </button>

                        <button 
                            onClick={() => setActiveTab('security')}
                            className={`flex items-center gap-3 px-5 py-4 rounded-xl text-sm font-bold transition-all duration-200 text-left ${activeTab === 'security' ? 'bg-white dark:bg-[#1f2937] text-emerald-600 dark:text-emerald-400 shadow-sm border border-slate-200 dark:border-slate-700' : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50'}`}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                            Keamanan Akun
                        </button>

                        <button 
                            onClick={() => setActiveTab('danger')}
                            className={`flex items-center gap-3 px-5 py-4 rounded-xl text-sm font-bold transition-all duration-200 text-left ${activeTab === 'danger' ? 'bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-500 shadow-sm border border-red-100 dark:border-red-900/30' : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50 hover:text-red-500'}`}
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                            Zona Berbahaya
                        </button>
                    </aside>

                    {/* Kolom Kanan: Area Konten Formulir */}
                    <div className="w-full lg:w-3/4">
                        
                        {/* TAB 1: INFORMASI PROFIL */}
                        {activeTab === 'profile' && (
                            <div className="bg-white dark:bg-[#1f2937] p-8 sm:p-10 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-none animate-[fadeIn_0.3s_ease-out]">
                                <header className="mb-8 border-b border-slate-100 dark:border-slate-800 pb-5">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Informasi Profil</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">Perbarui detail identitas dan alamat email komunikasi Anda.</p>
                                </header>
                                <UpdateProfileForm mustVerifyEmail={mustVerifyEmail} status={status} user={user} />
                            </div>
                        )}

                        {/* TAB 2: KEAMANAN KATA SANDI */}
                        {activeTab === 'security' && (
                            <div className="bg-white dark:bg-[#1f2937] p-8 sm:p-10 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-none animate-[fadeIn_0.3s_ease-out]">
                                <header className="mb-8 border-b border-slate-100 dark:border-slate-800 pb-5">
                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Keamanan Kredensial</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">Pastikan akun Anda menggunakan kata sandi yang kuat dan unik untuk melindungi data transaksi.</p>
                                </header>
                                <UpdatePasswordForm />
                            </div>
                        )}

                        {/* TAB 3: HAPUS AKUN */}
                        {activeTab === 'danger' && (
                            <div className="bg-white dark:bg-[#1f2937] p-8 sm:p-10 rounded-2xl border border-red-200 dark:border-red-900/30 shadow-lg shadow-red-100 dark:shadow-none animate-[fadeIn_0.3s_ease-out] relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-1.5 h-full bg-red-500"></div>
                                <header className="mb-8 border-b border-slate-100 dark:border-slate-800 pb-5">
                                    <h3 className="text-xl font-bold text-red-600 dark:text-red-500">Hapus Akun Ekosistem</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">Peringatan: Tindakan ini bersifat permanen dan tidak dapat dibatalkan.</p>
                                </header>
                                <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 p-5 rounded-xl mb-8">
                                    <p className="text-sm text-red-800 dark:text-red-300 font-medium">
                                        Setelah akun Anda dihapus, semua sumber daya, data analitik transaksi, dan riwayat pencegahan penipuan (fraud) akan dihapus secara permanen. Harap unduh data atau informasi apa pun yang ingin Anda simpan sebelum melanjutkan.
                                    </p>
                                </div>
                                <DeleteUserForm />
                            </div>
                        )}

                    </div>
                </div>
            </main>

            {/* Custom Animation Keyframes */}
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
}

// ============================================================================
// KOMPONEN FORMULIR INTERNAL (DIUBAH MENJADI DESAIN PREMIUM)
// ============================================================================

function UpdateProfileForm({ mustVerifyEmail, status, user }) {
    const { data, setData, patch, errors, processing, recentlySuccessful } = useForm({
        name: user.name,
        email: user.email,
    });

    const submit = (e) => {
        e.preventDefault();
        patch(route('profile.update'));
    };

    return (
        <form onSubmit={submit} className="space-y-6 max-w-xl">
            {/* Field Nama */}
            <div>
                <label htmlFor="name" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Nama Pengelola</label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </div>
                    <input
                        id="name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        className="w-full bg-slate-50 dark:bg-[#111827] border border-slate-300 dark:border-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl pl-11 pr-4 py-3 text-slate-900 dark:text-white transition shadow-sm"
                    />
                </div>
                {errors.name && <p className="mt-2 text-sm text-red-500">{errors.name}</p>}
            </div>

            {/* Field Email */}
            <div>
                <label htmlFor="email" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Email Perusahaan</label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <input
                        id="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        className="w-full bg-slate-50 dark:bg-[#111827] border border-slate-300 dark:border-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl pl-11 pr-4 py-3 text-slate-900 dark:text-white transition shadow-sm"
                    />
                </div>
                {errors.email && <p className="mt-2 text-sm text-red-500">{errors.email}</p>}
            </div>

            {mustVerifyEmail && user.email_verified_at === null && (
                <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 p-4 rounded-xl">
                    <p className="text-sm text-amber-800 dark:text-amber-400 font-medium">
                        Alamat email Anda belum diverifikasi.
                        <Link
                            href={route('verification.send')}
                            method="post"
                            as="button"
                            className="font-bold underline ml-1 hover:text-amber-900 dark:hover:text-amber-300 transition"
                        >
                            Kirim ulang email verifikasi.
                        </Link>
                    </p>
                    {status === 'verification-link-sent' && (
                        <div className="mt-2 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                            Tautan verifikasi baru telah dikirim!
                        </div>
                    )}
                </div>
            )}

            <div className="flex items-center gap-5 pt-6">
                <button 
                    disabled={processing} 
                    className="px-8 py-3.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold rounded-xl transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50"
                >
                    Simpan Perubahan
                </button>
                <Transition
                    show={recentlySuccessful}
                    enter="transition ease-in-out duration-300"
                    enterFrom="opacity-0 -translate-x-2"
                    leave="transition ease-in-out duration-300"
                    leaveTo="opacity-0"
                >
                    <p className="text-sm text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1.5">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                        Berhasil Disimpan
                    </p>
                </Transition>
            </div>
        </form>
    );
}

function UpdatePasswordForm() {
    const passwordInput = useRef();
    const currentPasswordInput = useRef();

    const { data, setData, errors, put, reset, processing, recentlySuccessful } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword = (e) => {
        e.preventDefault();
        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current.focus();
                }
                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current.focus();
                }
            },
        });
    };

    return (
        <form onSubmit={updatePassword} className="space-y-6 max-w-xl">
            {/* Password Lama */}
            <div>
                <label htmlFor="current_password" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Kata Sandi Saat Ini</label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" /></svg>
                    </div>
                    <input
                        id="current_password"
                        ref={currentPasswordInput}
                        value={data.current_password}
                        onChange={(e) => setData('current_password', e.target.value)}
                        type="password"
                        className="w-full bg-slate-50 dark:bg-[#111827] border border-slate-300 dark:border-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl pl-11 pr-4 py-3 text-slate-900 dark:text-white transition shadow-sm"
                    />
                </div>
                {errors.current_password && <p className="mt-2 text-sm text-red-500">{errors.current_password}</p>}
            </div>

            {/* Password Baru */}
            <div>
                <label htmlFor="password" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Kata Sandi Baru</label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
                    </div>
                    <input
                        id="password"
                        ref={passwordInput}
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        type="password"
                        className="w-full bg-slate-50 dark:bg-[#111827] border border-slate-300 dark:border-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl pl-11 pr-4 py-3 text-slate-900 dark:text-white transition shadow-sm"
                    />
                </div>
                {errors.password && <p className="mt-2 text-sm text-red-500">{errors.password}</p>}
            </div>

            {/* Konfirmasi Password */}
            <div>
                <label htmlFor="password_confirmation" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Ulangi Sandi Baru</label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <input
                        id="password_confirmation"
                        value={data.password_confirmation}
                        onChange={(e) => setData('password_confirmation', e.target.value)}
                        type="password"
                        className="w-full bg-slate-50 dark:bg-[#111827] border border-slate-300 dark:border-slate-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl pl-11 pr-4 py-3 text-slate-900 dark:text-white transition shadow-sm"
                    />
                </div>
                {errors.password_confirmation && <p className="mt-2 text-sm text-red-500">{errors.password_confirmation}</p>}
            </div>

            <div className="flex items-center gap-5 pt-6">
                <button 
                    disabled={processing} 
                    className="px-8 py-3.5 bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 font-bold rounded-xl transition shadow-md disabled:opacity-50"
                >
                    Perbarui Keamanan
                </button>
                <Transition
                    show={recentlySuccessful}
                    enter="transition ease-in-out duration-300"
                    enterFrom="opacity-0 -translate-x-2"
                    leave="transition ease-in-out duration-300"
                    leaveTo="opacity-0"
                >
                    <p className="text-sm text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1.5">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                        Sandi Diperbarui
                    </p>
                </Transition>
            </div>
        </form>
    );
}

function DeleteUserForm() {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
    const passwordInput = useRef();

    const { data, setData, delete: destroy, processing, reset, errors } = useForm({ password: '' });

    const confirmUserDeletion = () => setConfirmingUserDeletion(true);

    const deleteUser = (e) => {
        e.preventDefault();
        destroy(route('profile.destroy'), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);
        reset();
    };

    return (
        <section className="max-w-xl">
            <button 
                onClick={confirmUserDeletion} 
                className="px-8 py-3.5 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl transition shadow-lg shadow-red-500/20"
            >
                Hapus Akun Permanen
            </button>

            {/* Modal Konfirmasi Premium */}
            {confirmingUserDeletion && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 backdrop-blur-sm px-4 animate-[fadeIn_0.2s_ease-out]">
                    <div className="bg-white dark:bg-[#1f2937] rounded-3xl shadow-2xl max-w-lg w-full p-8 sm:p-10 border border-slate-200 dark:border-slate-700 relative overflow-hidden transform scale-100">
                        <div className="absolute top-0 left-0 w-full h-1.5 bg-red-500"></div>
                        
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 dark:text-red-500">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                                Hapus Akun Safia?
                            </h2>
                        </div>

                        <p className="text-slate-600 dark:text-slate-400 text-sm mb-8 leading-relaxed">
                            Semua data pengaturan, log analitik, dan preferensi keamanan Anda akan dihapus selamanya. Silakan masukkan kata sandi Anda sebagai otorisasi akhir.
                        </p>

                        <form onSubmit={deleteUser}>
                            <div className="relative mb-8">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                                </div>
                                <input
                                    type="password"
                                    placeholder="Masukkan kata sandi Anda"
                                    ref={passwordInput}
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className="w-full bg-slate-50 dark:bg-[#111827] border border-slate-300 dark:border-slate-700 focus:border-red-500 focus:ring-1 focus:ring-red-500 rounded-xl pl-11 pr-4 py-3.5 text-slate-900 dark:text-white transition shadow-inner"
                                />
                                {errors.password && <p className="text-sm font-bold text-red-500 mt-2">{errors.password}</p>}
                            </div>

                            <div className="flex justify-end gap-3">
                                <button type="button" onClick={closeModal} className="px-6 py-3 bg-white dark:bg-[#1f2937] text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold rounded-xl transition">
                                    Batal
                                </button>
                                <button type="submit" disabled={processing} className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl transition disabled:opacity-50 shadow-md shadow-red-500/20">
                                    Konfirmasi Hapus
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
}