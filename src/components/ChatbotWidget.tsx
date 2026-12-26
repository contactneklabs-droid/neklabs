import { Suspense, lazy, useState } from 'react';
import type { Message } from './ChatbotPanel';
import './Chatbot.css';

const ChatbotPanel = lazy(() =>
  import('./ChatbotPanel').then((m) => ({ default: m.ChatbotPanel }))
);

const initialMessages: Message[] = [
  {
    id: 0,
    role: 'assistant',
    text: "Hello! Welcome to NEk LABS. I'm here to help you explore our services, products and approach. What would you like to know?",
  },
];

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [sessionKey, setSessionKey] = useState(0);

  function handleClose() {
    setOpen(false);
    setMessages(initialMessages);
    setSessionKey((n) => n + 1);
  }

  return (
    <>
      {open && (
        <Suspense fallback={null}>
          <ChatbotPanel
            key={sessionKey}
            messages={messages}
            setMessages={setMessages}
            onMinimize={() => setOpen(false)}
            onClose={handleClose}
          />
        </Suspense>
      )}

      <button
        type="button"
        className={`chat-launcher${open ? ' chat-launcher--hidden' : ''}`}
        aria-label="Open NEk LABS Assistant"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 11.5a7.5 7.5 0 0 1-11.2 6.5L4 19.5l1.5-4.1A7.5 7.5 0 1 1 20 11.5Z" />
          <path d="M8.5 11h.01M12 11h.01M15.5 11h.01" />
        </svg>
        <span className="chat-launcher__label">ASK NEk LABS</span>
      </button>
    </>
  );
}
