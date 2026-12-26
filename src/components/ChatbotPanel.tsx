import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Dispatch, FormEvent, KeyboardEvent, SetStateAction } from 'react';
import { Link } from 'react-router-dom';
import { routes } from '../config/routes';
import { chatbotKnowledge, searchKnowledge } from '../lib/chatbotSearch';
import type { KnowledgeEntry } from '../lib/chatbotSearch';
import { debounce } from '../lib/debounce';
import { ArrowUpRight, CloseIcon } from './Icons';

export interface Message {
  id: number;
  role: 'assistant' | 'user';
  text: string;
  entry?: KnowledgeEntry;
  showContactCta?: boolean;
}

const routeMap: Record<string, string> = {
  home: routes.home,
  about: routes.about,
  services: routes.services,
  standard: routes.standard,
  contact: routes.contact,
  'work:nek-forge': routes.work('nek-forge'),
  'work:nek-studiodeck': routes.work('nek-studiodeck'),
  'work:nek-controldeck': routes.work('nek-controldeck'),
  'work:nek-performance-os': routes.work('nek-performance-os'),
  'work:nek-smart-device-control': routes.work('nek-smart-device-control'),
  'work:gokush-photography': routes.work('gokush-photography'),
};

interface ChatbotPanelProps {
  messages: Message[];
  setMessages: Dispatch<SetStateAction<Message[]>>;
  onMinimize: () => void;
  onClose: () => void;
}

export function ChatbotPanel({
  messages,
  setMessages,
  onMinimize,
  onClose,
}: ChatbotPanelProps) {
  const [input, setInput] = useState('');
  const [hint, setHint] = useState<string | null>(null);
  const nextId = useRef(Math.max(0, ...messages.map((m) => m.id)) + 1);
  const latestRequest = useRef(0);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  const runPreview = useCallback((query: string, requestId: number) => {
    if (requestId !== latestRequest.current) return;
    const result = searchKnowledge(query);
    if (requestId !== latestRequest.current) return;
    setHint(result ? `Best match: ${result.entry.title} — press Enter` : 'No verified match in this guide');
  }, []);

  const debouncedPreview = useMemo(
    () => debounce((query: string, requestId: number) => runPreview(query, requestId), 300),
    [runPreview]
  );

  useEffect(() => () => debouncedPreview.cancel(), [debouncedPreview]);

  useEffect(() => {
    inputRef.current?.focus();
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onMinimize();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onMinimize]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages]);

  function handleInputChange(value: string) {
    setInput(value);
    const requestId = ++latestRequest.current;
    debouncedPreview.cancel();
    const normalized = value.trim();
    if (!normalized) {
      setHint(null);
      return;
    }
    debouncedPreview(normalized, requestId);
  }

  function submitQuestion(raw: string) {
    const question = raw.trim();
    if (!question) return;

    latestRequest.current += 1;
    debouncedPreview.cancel();
    setHint(null);

    const result = searchKnowledge(question);
    const reply: Message = result
      ? {
          id: nextId.current++,
          role: 'assistant',
          text: result.entry.answer,
          entry: result.entry,
          showContactCta: result.entry.showContactCta,
        }
      : {
          id: nextId.current++,
          role: 'assistant',
          text: chatbotKnowledge.fallback,
          showContactCta: true,
        };

    setMessages((current) => [
      ...current,
      { id: nextId.current++, role: 'user', text: question },
      reply,
    ]);
    setInput('');
    inputRef.current?.focus();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitQuestion(input);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      submitQuestion(input);
    }
  }

  return (
    <section
      className="chat-panel"
      role="dialog"
      aria-label="NEK LABS Assistant"
    >
      <header className="chat-panel__header">
        <div>
          <p className="chat-panel__title">NEK LABS ASSISTANT</p>
          <p className="chat-panel__subtitle">Your guide to NEk LABS.</p>
        </div>
        <div className="chat-panel__controls">
          <button
            type="button"
            className="chat-panel__control"
            aria-label="Minimize assistant"
            title="Minimize"
            onClick={onMinimize}
          >
            <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M3 8h10" />
            </svg>
          </button>
          <button
            type="button"
            className="chat-panel__control"
            aria-label="Close assistant"
            title="Close"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>
      </header>

      <div className="chat-panel__log" ref={logRef} role="log" aria-live="polite">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`chat-msg chat-msg--${message.role}`}
          >
            <p className="chat-msg__text">{message.text}</p>
            {message.entry?.links && message.entry.links.length > 0 && (
              <div className="chat-msg__links">
                {message.entry.links.map((link) => {
                  const to = routeMap[link.route];
                  if (!to) return null;
                  return (
                    <Link key={link.route} to={to} onClick={onMinimize}>
                      {link.label}
                      <ArrowUpRight />
                    </Link>
                  );
                })}
              </div>
            )}
            {message.showContactCta && (
              <Link className="chat-msg__cta" to={routes.contact} onClick={onMinimize}>
                Start a project
                <ArrowUpRight />
              </Link>
            )}
          </div>
        ))}

        {messages.length === 1 && (
          <div className="chat-suggestions">
            <span className="chat-suggestions__label">Suggested questions</span>
            {chatbotKnowledge.suggestions.map((question) => (
              <button
                key={question}
                type="button"
                className="chat-suggestion"
                onClick={() => submitQuestion(question)}
              >
                {question}
              </button>
            ))}
          </div>
        )}
      </div>

      <form className="chat-panel__form" onSubmit={handleSubmit}>
        {hint && <p className="chat-panel__hint">{hint}</p>}
        <div className="chat-panel__input-row">
          <textarea
            ref={inputRef}
            className="chat-panel__input"
            rows={1}
            value={input}
            onChange={(e) => handleInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about NEk LABS…"
            aria-label="Ask a question about NEk LABS"
          />
          <button type="submit" className="chat-panel__send" aria-label="Send question">
            <ArrowUpRight />
          </button>
        </div>
        <p className="chat-panel__note">Offline studio guide · Press Enter to send</p>
      </form>
    </section>
  );
}
