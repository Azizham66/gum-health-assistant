'use client';

import { useState, useEffect, useRef } from 'react';
import type { Message, ParsedReply, Conversation } from '@/app/types/chat';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import { Smile, Ghost } from 'lucide-react';

const GREETING: ParsedReply = {
  answer:
    `Merhaba! Ben **Nutrident-Health**. \n\nDiş eti sağlığı, diş eti hastalıkları, tedavi yöntemleri ve ağız hijyeni hakkında sorularınızı yanıtlamak için buradayım.\n\nSize nasıl yardımcı olabilirim?`,
};

interface ChatWindowProps {
  conversation: Conversation;
  onUpdate: (updated: Conversation) => void;
  isTemporary?: boolean;
}

export default function ChatWindow({ conversation, onUpdate, isTemporary }: ChatWindowProps) {
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation.messages, isLoading]);

  async function handleSend(text: string) {
    const newUserMsg: Message = { role: 'user', content: text };
    const updatedMessages: Message[] = [...conversation.messages, newUserMsg];

    // Optimistically update messages (keep title as is until AI responds)
    const optimisticConvo: Conversation = {
      ...conversation,
      messages: updatedMessages,
    };
    onUpdate(optimisticConvo);

    setIsLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages,
          conversationId: conversation.id,
        }),
      });

      let data;
      try {
        const text = await res.text();
        try {
          data = JSON.parse(text);
        } catch {
          console.error('Server returned non-JSON response:', text.slice(0, 500));
          throw new Error(`Sunucu hatası (${res.status}): Lütfen Vercel loglarını kontrol edin.`);
        }
      } catch (parseErr: unknown) {
        throw parseErr;
      }

      if (!res.ok || data.error) {
        const errorMessage = data.error || `Hata ${res.status}`;
        const errReply: ParsedReply = {
          answer: errorMessage,
          warning: 'Lütfen tekrar deneyin.',
        };
        const errMsg: Message = { role: 'model', content: JSON.stringify(errReply) };
        onUpdate({ ...optimisticConvo, messages: [...updatedMessages, errMsg] });
        return;
      }

      const reply: ParsedReply = data.reply;
      const aiMsg: Message = { role: 'model', content: JSON.stringify(reply) };
      
      const newTitle = (conversation.title === 'Yeni Sohbet' && reply.title)
        ? reply.title
        : conversation.title;

      onUpdate({
        ...optimisticConvo,
        title: newTitle,
        messages: [...updatedMessages, aiMsg],
      });
    } catch {
      const errReply: ParsedReply = {
        answer: 'Sunucuya bağlanılamadı. İnternet bağlantınızı kontrol edin.',
        warning: 'Lütfen daha sonra tekrar deneyin.',
      };
      const errMsg: Message = { role: 'model', content: JSON.stringify(errReply) };
      onUpdate({ ...optimisticConvo, messages: [...updatedMessages, errMsg] });
    } finally {
      setIsLoading(false);
    }
  }

  async function handleRetry(index: number) {
    if (isLoading) return;
    const userMsg = conversation.messages[index - 1];
    const aiMsg = conversation.messages[index];
    if (!userMsg || userMsg.role !== 'user') return;

    // Truncate the UI conversation up to the user message
    const baseMessages = conversation.messages.slice(0, index);
    const optimisticConvo: Conversation = { ...conversation, messages: baseMessages };
    onUpdate(optimisticConvo);
    setIsLoading(true);

    // Build the specific retry prompt as requested by the user
    const retryPrompt = `Aşağıdaki soruya yanıt verdin ancak yanıtın yeniden üretilmesi isteniyor.
Kullanıcı Sorusu: "${userMsg.content}"
Önceki Yanıtın (JSON): ${aiMsg.content}

LİTFEN YENİDEN DENE: Soruya farklı bir şekilde, daha iyi bir yanıt üret. (Önceki bilgileri kullanabilirsin ancak farklı ifade et). Yanıtın yine KESİNLİKLE JSON formatında olmalıdır.`;

    // The API request sends the history up to index-1, plus the special retry user message
    const apiMessages: Message[] = [
      ...baseMessages.slice(0, -1),
      { role: 'user', content: retryPrompt }
    ];

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          conversationId: conversation.id,
        }),
      });

      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error);

      const reply: ParsedReply = data.reply;
      const newAiMsg: Message = { role: 'model', content: JSON.stringify(reply) };
      onUpdate({ ...optimisticConvo, messages: [...baseMessages, newAiMsg] });
    } catch {
      const errReply: ParsedReply = {
        answer: 'Yeniden üretilirken bir hata oluştu.',
        warning: 'Lütfen tekrar deneyin.',
      };
      const errMsg: Message = { role: 'model', content: JSON.stringify(errReply) };
      onUpdate({ ...optimisticConvo, messages: [...baseMessages, errMsg] });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="chat-window-container">
      {/* Message list */}
      <div className="messages-area">
        {/* Warning if Temporary Chat */}
        {isTemporary && (
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex gap-3 text-sm text-slate-300 md:w-3/4 mx-auto mb-6 shadow-sm">
            <Ghost className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
            <p>
              <strong className="text-white block mb-0.5">Geçici Sohbet Aktif</strong>
              Bu sohbetteki mesajlar cihazınıza kaydedilmez. Sayfayı yenilediğinizde veya kapattığınızda bu konuşma tamamen silinir.
            </p>
          </div>
        )}

        {/* Greeting shown when conversation has no messages yet */}
        {conversation.messages.length === 0 && (
          <ChatMessage role="model" reply={GREETING} />
        )}

        {conversation.messages.map((msg, i) => {
          if (msg.role === 'user') {
            return <ChatMessage key={i} role="user" content={msg.content} />;
          }
          let reply: ParsedReply;
          try {
            reply = JSON.parse(msg.content) as ParsedReply;
          } catch {
            reply = { answer: msg.content };
          }
          return (
            <ChatMessage 
              key={i} 
              role="model" 
              reply={reply} 
              onRetry={() => handleRetry(i)} 
            />
          );
        })}

        {/* Typing indicator */}
        {isLoading && (
          <div className="flex items-start gap-3 mb-4">
            <div className="ai-avatar"><Smile className="w-5 h-5 text-teal-400" /></div>
            <div className="ai-bubble">
              <div className="typing-dots" aria-label="Yanıt yükleniyor">
                <span /><span /><span />
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <ChatInput onSend={handleSend} isLoading={isLoading} />
    </div>
  );
}
