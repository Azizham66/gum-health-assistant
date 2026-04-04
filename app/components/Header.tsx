import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="header-logo">
          <Image src="/icon2.png" alt="Logo" className="w-11 h-11 object-contain" width={44} height={44} />
          <div>
            <Link href="/"><h1 className="header-title">Nutrident-Health</h1></Link>
            <p className="header-subtitle">Yapay Zeka Destekli Periodontoloji Rehberi</p>
          </div>
        </div>
        <div className="header-badge">
          <span className="badge-dot" aria-hidden="true" />
          Çevrimiçi
        </div>
      </div>
    </header>
  );
}
