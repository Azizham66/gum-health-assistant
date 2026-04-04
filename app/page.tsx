import Link from 'next/link';
import { ShieldCheck, Zap, Activity, ArrowRight, Ghost } from 'lucide-react';
import Image from 'next/image';

export default function LandingPage() {
  return (
    <div className="h-full bg-[#060d1a] text-white flex flex-col font-sans selection:bg-teal-500/30 overflow-y-auto w-full">
      {/* Navbar */}
      <nav className="flex items-center justify-between p-6 max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-2">
           <Image src="/icon2.png" alt="Logo" className="w-9 h-9 object-contain" width={36} height={36} />
           <Link href="/"><span className="font-bold text-lg tracking-tight">Nutrident-Health</span></Link>
        </div>
        <Link href="/chat" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
          Uygulamaya Git
        </Link>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 pt-16 pb-32">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-semibold uppercase tracking-widest mb-10 animate-fade-in shadow-[0_0_20px_-5px_rgba(45,212,191,0.3)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
          </span>
          Yapay Zeka Destekli
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 max-w-4xl text-transparent bg-clip-text bg-linear-to-br from-white to-slate-400 leading-tight">
          Ağız Sağlığınız İçin <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-teal-400 to-emerald-400">Akıllı Sağlık Rehberi</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-12 leading-relaxed font-light">
          Diş eti hastalıkları, tedavi yöntemleri ve ağız bakım rutinleri hakkında saniyeler içinde kanıta dayalı bilgi alın. 
          KVKK uyumlu, tamamen ücretsiz ve güvenilir yeni nesil asistanınız.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link 
            href="/chat" 
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-black bg-linear-to-r from-teal-400 to-emerald-400 rounded-2xl hover:from-teal-300 hover:to-emerald-300 transition-all duration-300 shadow-[0_0_40px_-10px_rgba(45,212,191,0.6)] hover:shadow-[0_0_60px_-15px_rgba(45,212,191,0.8)] hover:-translate-y-1"
          >
            Hemen Sormaya Başla
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link 
            href="/chat?temporary-chat=true" 
            className="group relative inline-flex items-center justify-center px-6 py-4 font-semibold text-slate-300 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
          >
            <Ghost className="w-5 h-5 mr-2" />
            Geçici Sohbet Başlat
          </Link>
        </div>

        {/* Features / Trust Badges */}
        <div className="grid md:grid-cols-3 gap-8 mt-28 max-w-5xl mx-auto w-full text-left">
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center mb-5 text-teal-400">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Anında Yanıt</h3>
            <p className="text-slate-400 text-sm leading-relaxed">Merak ettiğiniz tüm diş eti sorunları için beklemeden, saniyeler içinde zengin içerikli bilgi alın.</p>
          </div>
          
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-sky-500/20 flex items-center justify-center mb-5 text-sky-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">%100 Gizlilik</h3>
            <p className="text-slate-400 text-sm leading-relaxed">Tüm sohbetler cihazınızda lokal olarak saklanır. Verileriniz sunuculara kaydedilmez veya pazarlanmaz.</p>
          </div>
          
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-5 text-purple-400">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">Bilimsel Kaynaklar</h3>
            <p className="text-slate-400 text-sm leading-relaxed">DSÖ ve Türk Dişhekimleri Birliği gibi güvenilir sağlık kurumlarının yönergelerine dayanan kesin yanıtlar üretir.</p>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-slate-500 text-sm mt-auto">
        <p>Nutrident-Health &mdash; Tıbbi tavsiye veya teşhis yerine geçmez.</p>
        <p>&copy; 2026 Nutrident-Health. Tüm hakları saklıdır.</p>
      </footer>
    </div>
  );
}
