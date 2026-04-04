'use client';

import { useState } from 'react';
import type { Conversation } from '@/app/types/chat';
import { Menu, X, Plus, MessageSquare, Trash2, Settings, Ghost } from 'lucide-react';
import Image from 'next/image';

const STORAGE_KEY = 'dis_eti_conversations';

export function clearConversations() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function loadConversations(): Conversation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Conversation[]) : [];
  } catch {
    return [];
  }
}

function saveConversations(convs: Conversation[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(convs));
  } catch {
    // storage full or unavailable — silently ignore
  }
}

function newConversation(): Conversation {
  return {
    id: crypto.randomUUID(),
    title: 'Yeni Sohbet',
    messages: [],
    createdAt: Date.now(),
  };
}

interface SidebarProps {
  activeId: string;
  onSelect: (conv: Conversation) => void;
  onNew: (conv: Conversation) => void;
  conversations: Conversation[];
  onDelete: (id: string) => void;
  onOpenSettings?: () => void;
  isTemporary?: boolean;
}

export default function Sidebar({
  activeId,
  onSelect,
  onNew,
  conversations,
  onDelete,
  onOpenSettings,
  isTemporary,
}: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  function handleNew() {
    const conv = newConversation();
    onNew(conv);
    setIsOpen(false);
  }

  return (
    <>
      {/* Mobile hamburger */}
      <button
        className="sidebar-hamburger"
        onClick={() => setIsOpen((o) => !o)}
        aria-label={isOpen ? 'Kenar çubuğunu kapat' : 'Kenar çubuğunu aç'}
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Overlay on mobile */}
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar panel */}
      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        {/* Logo + title */}
        <div className="sidebar-header">
          <Image src="/icon2.png" alt="Logo" className="w-8 h-8 object-contain" width={32} height={32} />
          <span className="sidebar-brand flex items-center gap-2">
            Nutrident-Health
            {isTemporary && <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-slate-300 font-normal border border-white/5 flex items-center gap-1"><Ghost className="w-3 h-3" />Geçici</span>}
          </span>
        </div>

        {/* New chat buttons */}
        <button className="new-chat-btn mb-3!" onClick={handleNew}>
          <Plus className="w-4 h-4" /> Yeni Sohbet
        </button>
        {!isTemporary && (
          <a
            href="/chat?temporary-chat=true"
            className="flex items-center gap-2 w-[calc(100%-1.5rem)] mx-auto mb-6 p-3.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors text-sm font-semibold shadow-sm"
          >
            <Ghost className="w-4 h-4" /> Geçici Sohbet Başlat
          </a>
        )}

        {/* Conversation list */}
        <nav className="conversations-list" aria-label="Geçmiş sohbetler">
          {conversations.filter(c => c.messages.length > 0).length === 0 ? (
            <p className="no-convs-text">Henüz sohbet yok.</p>
          ) : (
            [...conversations]
              .filter(conv => conv.messages.length > 0)
              .sort((a, b) => b.createdAt - a.createdAt)
              .map((conv) => (
                <div
                  key={conv.id}
                  className={`conv-item ${conv.id === activeId ? 'conv-item--active' : ''}`}
                >
                  <button
                    className="conv-title-btn"
                    onClick={() => {
                      onSelect(conv);
                      setIsOpen(false);
                    }}
                    title={conv.title}
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <span className="conv-title-text">{conv.title}</span>
                  </button>
                  <button
                    className="conv-delete-btn"
                    onClick={() => onDelete(conv.id)}
                    aria-label={`${conv.title} sohbetini sil`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
          )}
        </nav>

        {/* Footer disclaimer & Settings */}
        <div className="mt-auto pt-3 border-t border-white/10 flex items-center justify-between">
          <p className="sidebar-footer" style={{ border: 'none', padding: 0, textAlign: 'left', flex: 1 }}>
            Bu uygulama yalnızca bilgilendirme amaçlıdır.
          </p>
          <button 
            onClick={onOpenSettings}
            className="text-slate-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5 shrink-0 ml-2" 
            title="Ayarlar & Gizlilik"
            aria-label="Ayarlar & Gizlilik"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </aside>
    </>
  );
}

// Utility exports used by page.tsx
export { loadConversations, saveConversations, newConversation };
