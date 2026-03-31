import { X, Trash2, Info } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClearAll: () => void;
}

export default function SettingsModal({ isOpen, onClose, onClearAll }: SettingsModalProps) {
  if (!isOpen) return null;

  function handleClear() {
    if (window.confirm('Tüm sohbet geçmişini silmek istediğinize emin misiniz? Bu işlem geri alınamaz.')) {
      onClearAll();
      onClose();
    }
  }

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="border border-white/10 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-fade-in" style={{ backgroundColor: 'var(--navy-900)' }}>
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h2 className="text-lg font-bold text-white">Ayarlar & Gizlilik</h2>
          <button onClick={onClose} className="p-1 hover:bg-white/10 text-slate-400 hover:text-white rounded-lg transition-colors" aria-label="Kapat">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-5 space-y-6">
          <div className="flex gap-3 p-4 rounded-xl border" style={{ backgroundColor: 'rgba(20, 184, 166, 0.08)', borderColor: 'rgba(20, 184, 166, 0.2)' }}>
            <Info className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
            <p className="text-sm text-slate-300 leading-relaxed">
              <strong className="text-white block mb-1">Veri Gizliliği (KVKK/GDPR Uyumlu)</strong>
              Tüm sohbet geçmişiniz cihazınızda güvenle yerel olarak (localStorage) saklanır. Sohbet verileriniz analiz edilmek üzere hiçbir şekilde toplanmaz veya dış sunucularda depolanmaz. Verileriniz tamamen sizin cihazınızdadır.
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-3">Tehlikeli İşlemler</h3>
            <button
              onClick={handleClear}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-red-500/30 text-red-500 hover:bg-red-500/10 transition-colors text-sm font-semibold"
            >
              <Trash2 className="w-4 h-4" />
              Tüm Sohbet Geçmişini Temizle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
