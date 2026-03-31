'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Conversation } from '@/app/types/chat';
import Sidebar, {
  loadConversations,
  saveConversations,
  newConversation,
  clearConversations,
} from '@/app/components/Sidebar';
import ChatWindow from '@/app/components/ChatWindow';
import Header from '@/app/components/Header';
import SettingsModal from '@/app/components/SettingsModal';

export default function ChatPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConv, setActiveConv] = useState<Conversation | null>(null);
  const [mounted, setMounted] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [isTemporary, setIsTemporary] = useState(false);

  // Load from localStorage on mount (client only)
  useEffect(() => {
    const isTempParams = new URLSearchParams(window.location.search).get('temporary-chat') === 'true';
    setIsTemporary(isTempParams);

    const saved = loadConversations();
    
    // Always store the loaded histories in the sidebar
    if (saved.length > 0) {
      setConversations(saved);
    }

    if (isTempParams) {
      // The active chat is a new, unsaved temporary chat
      setActiveConv(newConversation());
    } else {
      if (saved.length > 0) {
        setActiveConv(saved.sort((a, b) => b.createdAt - a.createdAt)[0]);
      } else {
        const initial = newConversation();
        setConversations([initial]);
        setActiveConv(initial);
      }
    }
    setMounted(true);
  }, []);

  // Persist to localStorage whenever conversations change
  // Note: we only update `conversations` state if it's NOT a temporary chat
  useEffect(() => {
    if (mounted) {
      saveConversations(conversations);
    }
  }, [conversations, mounted]);

  const handleUpdate = useCallback((updated: Conversation) => {
    setActiveConv(updated);
    if (!isTemporary) {
      setConversations((prev) => {
        const exists = prev.some((c) => c.id === updated.id);
        return exists ? prev.map((c) => (c.id === updated.id ? updated : c)) : [updated, ...prev];
      });
    }
  }, [isTemporary]);

  const handleNew = useCallback((conv: Conversation) => {
    if (isTemporary) {
      setIsTemporary(false);
      window.history.replaceState({}, '', '/chat');
    }
    setConversations((prev) => [conv, ...prev]);
    setActiveConv(conv);
  }, [isTemporary]);

  const handleSelect = useCallback((conv: Conversation) => {
    if (isTemporary) {
      setIsTemporary(false);
      window.history.replaceState({}, '', '/chat');
    }
    setActiveConv(conv);
  }, [isTemporary]);

  const handleDelete = useCallback(
    (id: string) => {
      setConversations((prev) => {
        const filtered = prev.filter((c) => c.id !== id);
        if (activeConv?.id === id) {
          const next = filtered[0] ?? newConversation();
          if (filtered.length === 0) {
            setConversations([next]);
            setActiveConv(next);
            return [next];
          }
          setActiveConv(next);
        }
        return filtered;
      });
    },
    [activeConv],
  );

  const handleClearAll = useCallback(() => {
    clearConversations();
    const initial = newConversation();
    setConversations([initial]);
    setActiveConv(initial);
  }, []);

  if (!mounted || !activeConv) {
    return (
      <div className="app-loading">
        <span className="text-4xl animate-pulse">🦷</span>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        activeId={activeConv.id}
        conversations={conversations}
        onSelect={handleSelect}
        onNew={handleNew}
        onDelete={handleDelete}
        onOpenSettings={() => setSettingsOpen(true)}
        isTemporary={isTemporary}
      />
      <div className="main-area">
        <Header />
        <ChatWindow
          key={activeConv.id}
          conversation={activeConv}
          onUpdate={handleUpdate}
          isTemporary={isTemporary}
        />
      </div>
      
      <SettingsModal 
        isOpen={settingsOpen} 
        onClose={() => setSettingsOpen(false)} 
        onClearAll={handleClearAll} 
      />
    </div>
  );
}
