import React, { useEffect, useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        // Melacak pergerakan scroll untuk efek parallax pada grafis (spikes)
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <>
            <Head title="Daftar - Safia" />

            {/* Custom CSS untuk Marquee & Rotasi Spikes */}
            <style>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    display: flex;
                    width: max-content;
                    animation: marquee 25s linear infinite;
                }
                .animate-marquee:hover {
                    animation-play-state: paused;
                }
                .mask-image-gradient {
                    mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                    -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                }

                /* Animasi tambahan untuk memutar spikes secara perlahan */
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @keyframes spin-reverse-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(-360deg); }
                }
            `}</style>

            <div className="min-h-screen bg-[#040D0A] text-gray-100 font-sans selection:bg-emerald-500 selection:text-white flex flex-col relative overflow-hidden">
                
                {/* Efek Cahaya Latar */}
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-emerald-900/20 blur-[120px] rounded-full pointer-events-none"></div>

                {/* Navbar Sederhana Khusus Halaman Register */}
                <nav className="absolute top-0 w-full z-50">
                    <div className="w-full flex justify-between items-center px-8 py-6 max-w-screen-2xl mx-auto">
                        <Link href="/" className="flex items-center gap-3">
                            <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold tracking-tight text-white leading-none mb-1">safia</span>
                            </div>
                        </Link>
                        <Link href="/" className="text-sm font-medium text-gray-400 hover:text-white transition">
                            Kembali ke Beranda
                        </Link>
                    </div>
                </nav>

                {/* Container Utama (Split Layout) */}
                <div className="flex-1 flex flex-col lg:flex-row pt-24 pb-16 lg:py-0 min-h-[110vh]">
                    
                    {/* BAGIAN KIRI: Formulir Register */}
                    <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-24 xl:px-32 z-10 relative mt-10 lg:mt-0">
                        <div className="max-w-md w-full">
                            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-white mb-3">
                                Bergabung dengan Ekosistem
                            </h1>
                            <p className="text-gray-400 mb-10 text-lg">
                                Buat akun Safia untuk melindungi pendapatan dan memitigasi risiko bisnis Anda secara real-time.
                            </p>

                            <form onSubmit={submit} className="space-y-5">
                                {/* Field Nama */}
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Nama Lengkap</label>
                                    <input
                                        id="name"
                                        type="text"
                                        name="name"
                                        value={data.name}
                                        className="w-full bg-[#0a1914] border border-gray-800 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl px-4 py-3 text-white placeholder-gray-600 transition"
                                        placeholder="Nama Anda"
                                        autoComplete="name"
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                    />
                                    {errors.name && <p className="mt-2 text-sm text-red-500">{errors.name}</p>}
                                </div>

                                {/* Field Email */}
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Perusahaan</label>
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={data.email}
                                        className="w-full bg-[#0a1914] border border-gray-800 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl px-4 py-3 text-white placeholder-gray-600 transition"
                                        placeholder="admin@perusahaan.com"
                                        autoComplete="username"
                                        onChange={(e) => setData('email', e.target.value)}
                                        required
                                    />
                                    {errors.email && <p className="mt-2 text-sm text-red-500">{errors.email}</p>}
                                </div>

                                {/* Field Password */}
                                <div>
                                    <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">Kata Sandi</label>
                                    <input
                                        id="password"
                                        type="password"
                                        name="password"
                                        value={data.password}
                                        className="w-full bg-[#0a1914] border border-gray-800 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl px-4 py-3 text-white placeholder-gray-600 transition"
                                        placeholder="Minimal 8 karakter"
                                        autoComplete="new-password"
                                        onChange={(e) => setData('password', e.target.value)}
                                        required
                                    />
                                    {errors.password && <p className="mt-2 text-sm text-red-500">{errors.password}</p>}
                                </div>

                                {/* Field Confirm Password */}
                                <div>
                                    <label htmlFor="password_confirmation" className="block text-sm font-medium text-gray-300 mb-2">Konfirmasi Kata Sandi</label>
                                    <input
                                        id="password_confirmation"
                                        type="password"
                                        name="password_confirmation"
                                        value={data.password_confirmation}
                                        className="w-full bg-[#0a1914] border border-gray-800 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl px-4 py-3 text-white placeholder-gray-600 transition"
                                        placeholder="Ketik ulang kata sandi"
                                        autoComplete="new-password"
                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                        required
                                    />
                                    {errors.password_confirmation && <p className="mt-2 text-sm text-red-500">{errors.password_confirmation}</p>}
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-full shadow-sm text-base font-bold text-[#040D0A] bg-emerald-400 hover:bg-emerald-300 focus:outline-none transition duration-200 disabled:opacity-50 mt-4"
                                >
                                    {processing ? 'Memproses...' : 'Buat Akun Merchant'}
                                </button>
                            </form>
                            
                            <p className="mt-8 text-center text-sm text-gray-500">
                                Sudah memiliki akun?{' '}
                                {/* Menggunakan tag <a> standar untuk memutus cache navigasi Inertia */}
                                <a href={route('login')} className="font-semibold text-emerald-400 hover:text-emerald-300 transition">
                                    Masuk ke Dashboard
                                </a>
                            </p>
                        </div>
                    </div>

                    {/* BAGIAN KANAN: Animasi Grafis Geometris (Spikes) */}
                    <div className="hidden lg:block lg:w-1/2 relative overflow-hidden bg-[#071310] border-l border-gray-800/50 flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/10 to-transparent"></div>
                        
                        {/* Container SVG Parallax */}
                        <div className="relative w-full h-full flex items-center justify-center">
                            
                            {/* Spike 1: Bergerak naik-turun saat scroll + berputar konstan */}
                            <div 
                                className="absolute w-[800px] h-[800px] transition-transform duration-75 ease-out"
                                style={{ transform: `translateY(${scrollY * -0.15}px)` }}
                            >
                                <svg viewBox="0 0 100 100" className="w-full h-full opacity-20" style={{ animation: 'spin-slow 90s linear infinite' }}>
                                    <defs>
                                        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#10b981" />
                                            <stop offset="100%" stopColor="#042f2e" />
                                        </linearGradient>
                                    </defs>
                                    <polygon points="10,90 90,90 50,10" fill="url(#grad1)" />
                                </svg>
                            </div>

                            {/* Spike 2: Bergerak berlawanan saat scroll + berputar balik */}
                            <div 
                                className="absolute w-[600px] h-[600px] right-[-10%] transition-transform duration-75 ease-out"
                                style={{ transform: `translateY(${scrollY * 0.25}px)` }}
                            >
                                <svg viewBox="0 0 100 100" className="w-full h-full opacity-40" style={{ animation: 'spin-reverse-slow 75s linear infinite' }}>
                                    <defs>
                                        <linearGradient id="grad2" x1="100%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" stopColor="#34d399" />
                                            <stop offset="100%" stopColor="#022c22" />
                                        </linearGradient>
                                    </defs>
                                    <polygon points="20,80 100,60 40,0" fill="url(#grad2)" />
                                </svg>
                            </div>

                            {/* Spike 3: Bergerak cepat saat scroll + berputar pelan */}
                            <div 
                                className="absolute w-[400px] h-[400px] left-[-5%] bottom-[-10%] transition-transform duration-75 ease-out"
                                style={{ transform: `translateY(${scrollY * -0.35}px)` }}
                            >
                                <svg viewBox="0 0 100 100" className="w-full h-full opacity-30" style={{ animation: 'spin-slow 60s linear infinite' }}>
                                    <defs>
                                        <linearGradient id="grad3" x1="50%" y1="100%" x2="50%" y2="0%">
                                            <stop offset="0%" stopColor="#059669" />
                                            <stop offset="100%" stopColor="#064e3b" />
                                        </linearGradient>
                                    </defs>
                                    <polygon points="0,100 80,80 30,20" fill="url(#grad3)" />
                                </svg>
                            </div>
                            
                            <div className="relative z-10 text-center space-y-4 max-w-sm">
                                <h3 className="text-2xl font-bold text-white">Keamanan Skala Global</h3>
                                <p className="text-gray-400">Bergabunglah dengan ratusan merchant yang mengamankan transaksi mereka bersama Safia.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* BAGIAN BAWAH: Animasi Logo Mitra */}
                <div className="w-full py-12 border-t border-gray-800/60 bg-[#040D0A] relative z-10">
                    <div className="max-w-screen-2xl mx-auto px-8 text-center mb-8">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em]">Melindungi jaringan bisnis</p>
                    </div>

                    <div className="flex w-full overflow-hidden mask-image-gradient">
                        <div className="animate-marquee flex items-center gap-24 pr-24 opacity-50 grayscale transition duration-500">
                            {[1, 2].map((set) => (
                                <React.Fragment key={set}>
                                    <span className="text-3xl font-black tracking-tighter text-white">MAYAR</span>
                                    <span className="text-2xl font-bold text-white flex items-center gap-2"><div className="w-5 h-5 bg-[#635BFF] rounded-sm"></div> stripe</span>
                                    <span className="text-2xl font-bold text-white font-serif italic">Midtrans</span>
                                    <span className="text-2xl font-bold text-[#95BF47]">shopify</span>
                                    <span className="text-2xl font-bold text-[#96588a]">WooCommerce</span>
                                    <span className="text-2xl font-black tracking-tight text-white border-2 border-white px-2 py-0.5">XENDIT</span>
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </>
    );
}