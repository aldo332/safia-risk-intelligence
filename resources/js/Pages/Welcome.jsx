import React, { useState, useEffect } from 'react';
import { Link, Head } from '@inertiajs/react';

// Kamus Multi-bahasa (Sistem Lokalisasi Sederhana)
const translations = {
    ID: {
        nav: { product: "Produk", solutions: "Solusi", clients: "Klien", dev: "Developer", resources: "Sumber Daya", login: "Login / Daftar", dashboard: "Dashboard" },
        hero: {
            badge: "Dirancang untuk merchant Mayar",
            title1: "Intelijen bisnis dan",
            title2: "mitigasi risiko",
            title3: "untuk ekosistem Anda.",
            desc: "Kami memantau risiko transaksi, mendeteksi penyalahgunaan lisensi, dan menjaga kesehatan pendapatan Anda. Satu dashboard terpusat untuk membantu merchant Mayar mengambil keputusan berbasis data dalam hitungan detik.",
            btnDashboard: "Buka Dashboard",
            btnHowItWorks: "Pelajari Cara Kerja",
        },
        stats: {
            stat1Title: "Aktivitas mencurigakan", stat1Val: "+34% terdeteksi",
            stat2Title: "Anomali refund", stat2Val: "-27% / 30 hari",
            stat3Title: "Integrasi sistem", stat3Val: "< 10 baris kode"
        },
        how: {
            title1: "Perlindungan yang bekerja", title2: "di balik layar", title3: ".",
            desc: "Tiga langkah presisi dari Safia untuk memastikan setiap transaksi dalam ekosistem Anda bebas dari penyalahgunaan.",
            step1Title: "1. Integrasi Kilat", step1Desc: "Hubungkan infrastruktur pembayaran dan platform lisensi Anda melalui API kami hanya dalam hitungan menit. Tanpa interupsi operasional.",
            step2Title: "2. Analisis Real-time", step2Desc: "Mesin kecerdasan buatan kami memindai ratusan titik data seketika. Mendeteksi pembagian akun, VPN mencurigakan, dan anomali geolokasi.",
            step3Title: "3. Mitigasi Otomatis", step3Desc: "Terapkan tindakan langsung. Blokir transaksi berisiko tinggi atau cabut akses lisensi secara otomatis berdasarkan ambang batas toleransi Anda."
        },
        partner: "Terintegrasi sempurna dengan infrastruktur global"
    },
    EN: {
        nav: { product: "Product", solutions: "Solutions", clients: "Clients", dev: "Developers", resources: "Resources", login: "Login / Sign Up", dashboard: "Dashboard" },
        hero: {
            badge: "Designed for Mayar merchants",
            title1: "Business intelligence and",
            title2: "risk mitigation",
            title3: "for your ecosystem.",
            desc: "We monitor transaction risks, detect license abuse, and protect your revenue health. One centralized dashboard to help merchants make data-driven decisions in seconds.",
            btnDashboard: "Open Dashboard",
            btnHowItWorks: "Learn How It Works",
        },
        stats: {
            stat1Title: "Suspicious activities", stat1Val: "+34% detected",
            stat2Title: "Refund anomalies", stat2Val: "-27% / 30 days",
            stat3Title: "System integration", stat3Val: "< 10 lines of code"
        },
        how: {
            title1: "Protection that works", title2: "behind the scenes", title3: ".",
            desc: "Three precise steps from Safia to ensure every transaction in your ecosystem is free from abuse.",
            step1Title: "1. Lightning Integration", step1Desc: "Connect your payment infrastructure and licensing platform via our API in minutes. Zero operational interruption.",
            step2Title: "2. Real-time Analysis", step2Desc: "Our AI engine scans hundreds of data points instantly. Detecting account sharing, suspicious VPNs, and geolocation anomalies.",
            step3Title: "3. Automated Mitigation", step3Desc: "Apply direct actions. Block high-risk transactions or revoke license access automatically based on your tolerance thresholds."
        },
        partner: "Seamlessly integrated with global infrastructure"
    },
    JP: {
        nav: { product: "製品", solutions: "ソリューション", clients: "クライアント", dev: "開発者", resources: "リソース", login: "ログイン / 登録", dashboard: "ダッシュボード" },
        hero: {
            badge: "Mayarマーチャント向けに設計",
            title1: "エコシステムのための",
            title2: "ビジネスインテリジェンスと",
            title3: "リスク軽減。",
            desc: "取引リスクを監視し、ライセンスの乱用を検出し、収益の健全性を保護します。マーチャントが数秒でデータ主導の意思決定を行うための一元化されたダッシュボード。",
            btnDashboard: "ダッシュボードを開く",
            btnHowItWorks: "仕組みを見る",
        },
        stats: {
            stat1Title: "不審な活動", stat1Val: "+34% 検出",
            stat2Title: "返金異常", stat2Val: "-27% / 30日",
            stat3Title: "システム統合", stat3Val: "10行未満のコード"
        },
        how: {
            title1: "裏側で機能する", title2: "強力な保護", title3: "。",
            desc: "Safiaの正確な3つのステップにより、エコシステム内のすべての取引が乱用から守られます。",
            step1Title: "1. 迅速な統合", step1Desc: "APIを介して支払いインフラとライセンスプラットフォームを数分で接続します。運用の停止はありません。",
            step2Title: "2. リアルタイム分析", step2Desc: "AIエンジンが数百のデータポイントを即座にスキャンします。アカウント共有、不審なVPN、位置情報の異常を検出します。",
            step3Title: "3. 自動軽減", step3Desc: "直接的なアクションを適用します。許容しきい値に基づいて、高リスクの取引をブロックしたり、ライセンスアクセスを自動的に取り消したりします。"
        },
        partner: "グローバルインフラとのシームレスな統合"
    }
};

export default function Welcome({ auth }) {
    const [showNav, setShowNav] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [lang, setLang] = useState('ID');
    const [showLangMenu, setShowLangMenu] = useState(false);

    // Ambil teks sesuai bahasa yang dipilih
    const t = translations[lang];

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > lastScrollY && currentScrollY > 80) {
                setShowNav(false);
            } else {
                setShowNav(true);
            }
            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    return (
        <>
            <Head title="Safia - Risk & Revenue Intelligence" />
            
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
            `}</style>

            <div className="min-h-screen bg-[#040D0A] text-gray-100 font-sans selection:bg-emerald-500 selection:text-white pb-24 relative overflow-hidden">
                
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-emerald-900/20 blur-[120px] rounded-full pointer-events-none"></div>
                <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-teal-900/20 blur-[120px] rounded-full pointer-events-none"></div>

                {/* --- NAVBAR DINAMIS --- */}
                <nav className={`fixed top-0 w-full z-50 transition-transform duration-300 ease-in-out ${showNav ? 'translate-y-0' : '-translate-y-full'} bg-[#040D0A]/80 backdrop-blur-lg border-b border-gray-800/50`}>
                    <div className="w-full flex justify-between items-center px-8 py-5 max-w-screen-2xl mx-auto">
                        
                        <div className="flex items-center gap-3">
                            <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold tracking-tight text-white leading-none mb-1">safia</span>
                                <span className="text-[10px] font-bold tracking-[0.2em] text-emerald-500 uppercase leading-none">Risk & Revenue Intelligence</span>
                            </div>
                        </div>

                        <div className="hidden lg:flex space-x-10 text-base font-medium text-gray-300">
                            <a href="#" className="hover:text-white transition duration-200">{t.nav.product}</a>
                            <a href="#" className="hover:text-white transition duration-200">{t.nav.solutions}</a>
                            <a href="#" className="hover:text-white transition duration-200">{t.nav.clients}</a>
                            <a href="#" className="hover:text-white transition duration-200">{t.nav.dev}</a>
                            <a href="#" className="hover:text-white transition duration-200">{t.nav.resources}</a>
                        </div>

                        <div className="flex items-center gap-6">
                            
                            {/* Pemilih Bahasa */}
                            <div className="relative">
                                <button 
                                    onClick={() => setShowLangMenu(!showLangMenu)}
                                    className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition"
                                >
                                    <span>{lang}</span>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                                </button>
                                {showLangMenu && (
                                    <div className="absolute top-full right-0 mt-3 w-24 bg-[#0a1914] border border-gray-800 rounded-lg shadow-xl overflow-hidden z-50">
                                        {['ID', 'EN', 'JP'].map((l) => (
                                            <button 
                                                key={l}
                                                onClick={() => { setLang(l); setShowLangMenu(false); }}
                                                className={`w-full text-left px-4 py-2 text-sm ${lang === l ? 'text-emerald-400 font-bold bg-white/5' : 'text-gray-300 hover:bg-white/5 hover:text-white'} transition`}
                                            >
                                                {l}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {auth.user ? (
                                <Link href={route('dashboard')} className="px-7 py-3 text-base font-bold text-[#040D0A] bg-emerald-400 hover:bg-emerald-300 rounded-full transition duration-200">
                                    {t.nav.dashboard}
                                </Link>
                            ) : (
                                <Link href={route('login')} className="px-7 py-3 text-base font-bold text-[#040D0A] bg-emerald-400 hover:bg-emerald-300 rounded-full transition duration-200">
                                    {t.nav.login}
                                </Link>
                            )}
                        </div>
                    </div>
                </nav>

                {/* --- HERO SECTION --- */}
                <main className="max-w-screen-2xl mx-auto px-8 pt-48 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
                    
                    <div className="flex flex-col justify-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 w-fit mb-8">
                            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                            <span className="text-xs font-medium text-emerald-300 tracking-wide">{t.hero.badge}</span>
                        </div>
                        
                        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-8">
                            {t.hero.title1} <br />
                            <span className="text-emerald-400">{t.hero.title2}</span> <br/>
                            {t.hero.title3}
                        </h1>
                        
                        <p className="text-lg text-gray-400 mb-10 leading-relaxed max-w-xl">
                            {t.hero.desc}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-5 mb-16">
                            <Link href={route(auth.user ? 'dashboard' : 'login')} className="px-8 py-4 text-base font-bold text-[#040D0A] bg-emerald-400 hover:bg-emerald-300 rounded-full transition duration-200 flex items-center justify-center gap-2">
                                {t.hero.btnDashboard}
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                            </Link>
                            <a href="#how-it-works" className="px-8 py-4 text-base font-bold text-white bg-transparent border border-gray-700 hover:border-gray-500 rounded-full transition duration-200 flex items-center justify-center">
                                {t.hero.btnHowItWorks}
                            </a>
                        </div>

                        <div className="grid grid-cols-3 gap-6 border-t border-gray-800/60 pt-8">
                            <div>
                                <p className="text-sm text-gray-500 mb-1">{t.stats.stat1Title}</p>
                                <p className="text-xl font-bold text-emerald-400">{t.stats.stat1Val}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 mb-1">{t.stats.stat2Title}</p>
                                <p className="text-xl font-bold text-emerald-400">{t.stats.stat2Val}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 mb-1">{t.stats.stat3Title}</p>
                                <p className="text-xl font-bold text-white">{t.stats.stat3Val}</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative flex items-center justify-center lg:justify-end">
                        <div className="w-full max-w-lg bg-[#0a1914]/80 backdrop-blur-md border border-gray-800 rounded-3xl p-6 shadow-2xl">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-sm font-semibold text-gray-300 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Live Monitoring
                                </h3>
                                <span className="text-xs font-medium text-gray-500 bg-gray-900 px-3 py-1 rounded-full">Live · 24h</span>
                            </div>
                            
                            <div className="bg-[#040D0A] border border-gray-800/80 rounded-2xl p-5 mb-4">
                                <div className="flex justify-between items-center mb-8">
                                    <p className="text-xs font-medium text-gray-400">Risk-adjusted volume</p>
                                    <p className="text-xs font-medium text-gray-500">30D</p>
                                </div>
                                <div className="flex items-end gap-3 h-20">
                                    {[20, 30, 25, 40, 35, 60, 45].map((height, i) => (
                                        <div key={i} className="flex-1 bg-gradient-to-t from-emerald-900 to-emerald-400 rounded-t-sm" style={{ height: `${height}%` }}></div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-[#040D0A] border border-gray-800/80 rounded-2xl p-5 mb-4">
                                <div className="flex justify-between items-center mb-4">
                                    <p className="text-xs font-medium text-gray-400">Alerts</p>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="text-sm font-bold text-white">Fraud spike</p>
                                        </div>
                                        <span className="text-sm font-bold text-red-500">High</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="text-sm font-bold text-white">License abuse</p>
                                        </div>
                                        <span className="text-sm font-bold text-amber-500">Medium</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="text-sm font-bold text-white">Healthy cohort</p>
                                        </div>
                                        <span className="text-sm font-bold text-emerald-500">Low</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                {/* --- HOW IT WORKS SECTION --- */}
                <section id="how-it-works" className="py-24 bg-[#071310] border-t border-b border-gray-800/60 relative z-10">
                    <div className="max-w-7xl mx-auto px-8 text-center">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                            {t.how.title1} <span className="text-emerald-400">{t.how.title2}</span>{t.how.title3}
                        </h2>
                        <p className="text-lg text-gray-400 mb-20 max-w-2xl mx-auto">{t.how.desc}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                            <div className="bg-[#0a1914] p-10 rounded-3xl border border-gray-800 hover:border-emerald-500/30 transition duration-300">
                                <div className="w-14 h-14 bg-gray-800 rounded-2xl flex items-center justify-center mb-6">
                                    <svg className="w-7 h-7 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/></svg>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{t.how.step1Title}</h3>
                                <p className="text-gray-400 leading-relaxed">{t.how.step1Desc}</p>
                            </div>
                            
                            <div className="bg-[#0a1914] p-10 rounded-3xl border border-gray-800 hover:border-emerald-500/30 transition duration-300">
                                <div className="w-14 h-14 bg-gray-800 rounded-2xl flex items-center justify-center mb-6">
                                    <svg className="w-7 h-7 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{t.how.step2Title}</h3>
                                <p className="text-gray-400 leading-relaxed">{t.how.step2Desc}</p>
                            </div>

                            <div className="bg-[#0a1914] p-10 rounded-3xl border border-gray-800 hover:border-emerald-500/30 transition duration-300">
                                <div className="w-14 h-14 bg-gray-800 rounded-2xl flex items-center justify-center mb-6">
                                    <svg className="w-7 h-7 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{t.how.step3Title}</h3>
                                <p className="text-gray-400 leading-relaxed">{t.how.step3Desc}</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- INTEGRATION PARTNERS (Marquee) --- */}
                <section className="py-20 relative z-10 overflow-hidden">
                    <div className="max-w-screen-2xl mx-auto px-8 text-center mb-12">
                        <p className="text-sm font-bold text-gray-500 uppercase tracking-[0.2em]">{t.partner}</p>
                    </div>

                    <div className="flex w-full overflow-hidden mask-image-gradient">
                        <div className="animate-marquee flex items-center gap-24 pr-24 opacity-60 grayscale hover:grayscale-0 transition duration-500">
                            {[1, 2].map((set) => (
                                <React.Fragment key={set}>
                                    <span className="text-4xl font-black tracking-tighter text-white">MAYAR</span>
                                    <span className="text-3xl font-bold text-white flex items-center gap-2"><div className="w-6 h-6 bg-[#635BFF] rounded-sm"></div> stripe</span>
                                    <span className="text-3xl font-bold text-white font-serif italic">Midtrans</span>
                                    <span className="text-3xl font-bold text-[#95BF47]">shopify</span>
                                    <span className="text-3xl font-bold text-[#96588a]">WooCommerce</span>
                                    <span className="text-3xl font-black tracking-tight text-white border-2 border-white px-2 py-1">XENDIT</span>
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </section>

            </div>
        </>
    );
}