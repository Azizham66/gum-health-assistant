import { Smile } from 'lucide-react';

export default function Header() {
  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="header-logo">
          <Smile className="w-7 h-7 text-teal-400" />
          <div>
            <h1 className="header-title">Diş Eti Asistanı</h1>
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
