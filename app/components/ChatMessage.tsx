'use client';

import type { ParsedReply } from '@/app/types/chat';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Smile, BookOpen, AlertTriangle, Copy, Check, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface ChatMessageProps {
  role: 'user' | 'model';
  reply?: ParsedReply;
  content?: string; // for user messages
  onRetry?: () => void;
}

export default function ChatMessage({ role, reply, content, onRetry }: ChatMessageProps) {
  const [copied, setCopied] = useState(false);
  const [sourcesExpanded, setSourcesExpanded] = useState(false);

  function handleCopy(text: string) {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (role === 'user') {
    return (
      <div className="flex justify-end mb-4 animate-fade-in">
        <div className="user-bubble">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{content}</p>
        </div>
      </div>
    );
  }

  // AI message
  const answer = reply?.answer ?? '';
  const sources = reply?.sources ?? [];
  const warning = reply?.warning;

  return (
    <div className="flex items-start gap-3 mb-4 animate-fade-in">
      {/* Avatar */}
      <div className="ai-avatar" aria-label="Diş Eti Asistanı">
        <Smile className="w-5 h-5 text-teal-400" />
      </div>

      <div className="ai-bubble">
        {/* Main answer */}
        <div className="text-sm leading-relaxed markdown-content">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{answer}</ReactMarkdown>
        </div>

        {/* Sources */}
        {sources.length > 0 && (
          <div className="mt-4 pt-3 border-t border-white/10">
            <button 
              className="flex items-center text-xs text-slate-400 font-semibold mb-2 hover:text-slate-300 transition-colors cursor-pointer w-full text-left"
              onClick={() => setSourcesExpanded(!sourcesExpanded)}
              disabled={sources.length <= 2}
            >
              <BookOpen className="w-3.5 h-3.5 mr-1.5" /> 
              <span>Kaynaklar</span>
              {sources.length > 2 && (
                <span className="ml-auto flex items-center bg-white/5 px-2 py-0.5 rounded-full text-[10px]">
                  {sources.length} kaynak
                  {sourcesExpanded ? <ChevronUp className="w-3 h-3 ml-1" /> : <ChevronDown className="w-3 h-3 ml-1" />}
                </span>
              )}
            </button>
            <ul className="space-y-1">
              {(sourcesExpanded ? sources : sources.slice(0, 2)).map((src, i) => {
                const isUrl = src.startsWith('http');
                const href = isUrl ? src : `https://www.google.com/search?q=${encodeURIComponent(src)}`;
                return (
                  <li key={i} className="text-xs">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-400 hover:text-teal-300 underline underline-offset-2 decoration-teal-400/30 transition-colors block truncate w-full pr-4"
                      title={src}
                    >
                      • {src}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Health warning from AI */}
        {warning && (
          <div className="mt-4 pt-3 border-t border-amber-500/20">
            <p className="flex items-start text-xs text-amber-400 leading-relaxed">
              <AlertTriangle className="w-4 h-4 mr-1.5 shrink-0 mt-0.5" /> 
              <span>{warning}</span>
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-3 pt-2 flex items-center gap-2 border-t border-white/5">
          <button
            onClick={() => handleCopy(answer)}
            className="action-btn"
            title="Yanıtı Kopyala"
            aria-label="Kopyala"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          
          {onRetry && (
            <button
              onClick={onRetry}
              className="action-btn"
              title="Yeniden Üret"
              aria-label="Yeniden Üret"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
