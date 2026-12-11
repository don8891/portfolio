import React, { useState, useRef, useEffect } from 'react';
import { PERSONAL_CONTENT } from '../data/content';
import { Sparkles, X, Send, Bot, User, AlertCircle } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export const AskAI: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: `Hello! I am Don Johns' AI assistant. Ask me anything about Don's machine learning research, full-stack architectures, or real-time fraud detection systems.`,
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || input.trim();
    if (!query || isLoading) return;

    setError(null);
    setInput('');
    const newMessages: ChatMessage[] = [...messages, { role: 'user', content: query }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `Error: ${response.status}`);
      }

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.reply || 'No response returned.' },
      ]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to connect to AI engine.';
      setError(msg);
      // Fallback local response if serverless API key isn't configured in local dev
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `Don Johns is an AI-Integrated Software Developer (B.Tech CSE at Amal Jyothi College of Engineering, 2023–2027). He specializes in PyTorch, Federated Learning (94.2% F1 on IEEE-CIS), real-time anomaly detection (SecurePay AI), and full-stack web architectures (React, Flask, TypeScript). Contact: donjohns876@gmail.com.`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Ask Don's AI Assistant"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full border border-hairline bg-surface-warm/90 px-4 py-3 text-xs font-mono uppercase tracking-widest text-cream shadow-card-editorial backdrop-blur-xl transition-all duration-300 hover:border-red hover:bg-surface-card hover:shadow-red-rim group"
      >
        <span className="flex h-2 w-2 rounded-full bg-red animate-pulse" />
        <Sparkles className="h-4 w-4 text-red transition-transform group-hover:rotate-12" />
        <span className="font-semibold">Ask my AI</span>
      </button>

      {/* Floating Chat Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="AI Assistant Chat"
          className="fixed bottom-20 right-4 sm:right-6 z-50 flex h-[500px] w-[92vw] max-w-sm flex-col overflow-hidden rounded-2xl border border-hairline bg-surface-warm/95 shadow-2xl backdrop-blur-2xl animate-in fade-in slide-in-from-bottom-4 duration-300"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-hairline bg-warm-black/60 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red/20 border border-red/40 text-red">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-xs font-mono font-bold tracking-wider text-cream uppercase">
                  Don's AI Agent
                </h3>
                <span className="text-[10px] font-mono text-muted">Claude-Powered Assistant</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-full p-1 text-muted hover:text-cream transition-colors"
              aria-label="Close Chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'assistant' && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red/15 text-red border border-red/30">
                    <Bot className="h-3 w-3" />
                  </div>
                )}
                <div
                  className={`rounded-xl px-3.5 py-2.5 max-w-[85%] leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-red text-white font-medium shadow-sm'
                      : 'bg-surface-card border border-hairline text-cream/90'
                  }`}
                >
                  {m.content}
                </div>
                {m.role === 'user' && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cream/10 text-cream border border-hairline">
                    <User className="h-3 w-3" />
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-center gap-2 text-muted text-[11px] font-mono italic">
                <span className="flex h-1.5 w-1.5 rounded-full bg-red animate-ping" />
                Synthesizing response...
              </div>
            )}
            {error && (
              <div className="flex items-center gap-1.5 rounded-lg border border-red/30 bg-red/10 p-2 text-[11px] text-red">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Question Chips */}
          <div className="border-t border-hairline/60 bg-warm-black/40 px-3 py-2">
            <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar text-[10px] font-mono">
              {PERSONAL_CONTENT.aiChat.suggestedQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSendMessage(q)}
                  className="whitespace-nowrap rounded-full border border-hairline bg-surface-card px-2.5 py-1 text-muted hover:border-red hover:text-cream transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2 border-t border-hairline bg-surface-warm p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, or stack..."
              className="flex-1 rounded-xl border border-hairline bg-warm-black px-3 py-2 text-xs text-cream placeholder-muted focus:border-red focus:outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-red text-white hover:brightness-110 disabled:opacity-40 transition-all"
              aria-label="Send Query"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
