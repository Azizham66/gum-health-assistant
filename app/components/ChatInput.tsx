'use client';

interface ChatInputProps {
  onSend: (text: string) => void;
  isLoading: boolean;
}

export default function ChatInput({ onSend, isLoading }: ChatInputProps) {
  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit(e.currentTarget);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const textarea = e.currentTarget.querySelector('textarea')!;
    submit(textarea);
  }

  function submit(textarea: HTMLTextAreaElement) {
    const text = textarea.value.trim();
    if (!text || isLoading) return;
    onSend(text);
    textarea.value = '';
    textarea.style.height = 'auto';
  }

  function autoResize(e: React.ChangeEvent<HTMLTextAreaElement>) {
    e.currentTarget.style.height = 'auto';
    e.currentTarget.style.height = `${e.currentTarget.scrollHeight}px`;
  }

  function handleFormClick(e: React.MouseEvent<HTMLFormElement>) {
    // If the click is not on the button itself, focus the textarea
    if ((e.target as HTMLElement).tagName !== 'BUTTON') {
      const textarea = e.currentTarget.querySelector('textarea');
      textarea?.focus();
    }
  }

  return (
    <div className="input-area-wrapper">
      <form onSubmit={handleSubmit} onClick={handleFormClick} className="input-form cursor-text">
        <textarea
          id="chat-input"
          name="message"
          placeholder="Diş eti sağlığı hakkında bir soru sorun…"
          rows={1}
          className="chat-textarea"
          onKeyDown={handleKeyDown}
          onChange={autoResize}
          disabled={isLoading}
          aria-label="Soru girin"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="send-button"
          aria-label="Gönder"
        >
          {isLoading ? (
            <span className="loading-spinner" aria-hidden="true" />
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          )}
        </button>
      </form>

      {/* Static health warning – always visible */}
      <p className="health-warning-text">
        ⚠️ Nutrident-Health yapay zeka tarafından üretilen yanıtlar sağlar. Bu yanıtlar tıbbi tavsiye yerine geçmez. Ciddi sağlık sorunları için lütfen bir diş hekimine veya periodontoloji uzmanına başvurun.
      </p>
    </div>
  );
}
