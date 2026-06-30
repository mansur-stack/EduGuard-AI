import { useState, useRef, useEffect, memo } from 'react';
import { Send, Zap, RotateCcw, Bot } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useClaude } from '@/hooks/useClaude';
import { SYSTEM_PROMPTS } from '@/services/claude';

const QUICK = [
  "Integral nima va qanday hisoblanadi?",
  "Nyuton qonunlarini tushuntir",
  "Python OOP asoslarini o'rgat",
  "Kimyoviy reaksiya turlari",
  "Ingliz tilida IELTS tayyorgarlik",
  "Differensial tenglamalar nima?",
];

const TypingDots = () => (
  <div className="flex gap-1 items-center py-1">
    {[0, 1, 2].map(i => (
      <span
        key={i}
        className="w-2 h-2 rounded-full bg-brand-400 animate-bounce"
        style={{ animationDelay: `${i * 0.15}s` }}
      />
    ))}
  </div>
);

const Message = memo(({ msg }) => (
  <div className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
    <div className={`
      w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold
      ${msg.role === 'user'
        ? 'bg-gradient-to-br from-brand-500 to-brand-600 text-white'
        : 'bg-gradient-to-br from-emerald-500/20 to-brand-500/20 border border-white/10 text-emerald-400'}
    `}>
      {msg.role === 'user' ? 'Siz' : <Bot size={14} />}
    </div>
    <div className={`
      max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed
      ${msg.role === 'user'
        ? 'bg-brand-500/20 border border-brand-500/30 text-white rounded-br-sm'
        : 'bg-white/[0.04] border border-white/[0.06] text-[var(--color-text)] rounded-bl-sm'}
    `}>
      {msg.typing ? <TypingDots /> : <p className="whitespace-pre-wrap">{msg.content}</p>}
      {!msg.typing && (
        <div className="text-[10px] text-[var(--color-muted)] mt-1.5">
          {new Date(msg.ts).toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })}
        </div>
      )}
    </div>
  </div>
));
Message.displayName = 'Message';

const AIMentor = () => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Salom! Men EduGuard AI mentoringizman 🎓\n\nQaysi fandan yordam kerak? Tushuntiraman, misollar beraman va test ham yarataman!",
      ts: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const { send, loading } = useClaude();
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (text) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    setInput('');

    const userMsg = { role: 'user', content: msg, ts: Date.now() };
    const typingMsg = { role: 'assistant', content: '', typing: true, ts: Date.now() + 1 };

    setMessages(prev => [...prev, userMsg, typingMsg]);

    const history = [...messages, userMsg].map(m => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: m.content,
    }));

    const reply = await send(history, SYSTEM_PROMPTS.mentor);

    setMessages(prev => [
      ...prev.filter(m => !m.typing),
      {
        role: 'assistant',
        content: reply || "Xatolik yuz berdi. API kalitni tekshiring.",
        ts: Date.now(),
      },
    ]);
    inputRef.current?.focus();
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const reset = () => {
    setMessages([{
      role: 'assistant',
      content: 'Suhbat tozalandi. Yangi savolni kiriting! 💬',
      ts: Date.now(),
    }]);
  };

  return (
    <div className="p-6 grid lg:grid-cols-[1fr_280px] gap-6 h-[calc(100vh-80px)]">
      {/* Chat */}
      <Card className="flex flex-col !p-0 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.05]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-content-center">
              <Bot size={18} className="text-white m-auto" />
            </div>
            <div>
              <div className="font-semibold text-sm text-white">EduGuard AI Mentor</div>
              <div className="text-xs text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                Online
              </div>
            </div>
          </div>
          <button onClick={reset} className="btn-ghost p-2 rounded-lg text-xs gap-1 flex items-center">
            <RotateCcw size={13} />
            <span className="hidden sm:inline">Tozalash</span>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 scrollbar-hide">
          {messages.map((msg, i) => <Message key={i} msg={msg} />)}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="px-5 py-4 border-t border-white/[0.05]">
          <div className="flex gap-2">
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Savol yozing... (Enter — yuborish, Shift+Enter — qator)"
              rows={1}
              className="
                input-field flex-1 resize-none min-h-[44px] max-h-32
                leading-relaxed py-2.5
              "
              style={{ height: 'auto' }}
            />
            <Button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              loading={loading}
              size="md"
              className="self-end h-[44px] px-4"
            >
              <Send size={15} />
            </Button>
          </div>
        </div>
      </Card>

      {/* Side panel */}
      <div className="space-y-4 overflow-y-auto scrollbar-hide">
        <Card className="!p-4">
          <CardHeader>
            <Zap size={14} className="text-yellow-400" />
            <CardTitle className="!text-sm">Tez savollar</CardTitle>
          </CardHeader>
          <div className="space-y-2">
            {QUICK.map((q, i) => (
              <button
                key={i}
                onClick={() => handleSend(q)}
                disabled={loading}
                className="
                  w-full text-left text-xs px-3 py-2.5 rounded-lg
                  bg-white/[0.03] border border-white/[0.06]
                  text-[var(--color-muted)] hover:text-white
                  hover:bg-white/[0.06] hover:border-brand-500/30
                  transition-all duration-200 leading-relaxed
                "
              >
                {q}
              </button>
            ))}
          </div>
        </Card>

        <Card className="!p-4">
          <CardHeader>
            <CardTitle className="!text-sm">📊 Bugungi sessiya</CardTitle>
          </CardHeader>
          <div className="space-y-2">
            {[
              { label: "Berilgan savollar", val: `${messages.filter(m=>m.role==='user').length} ta` },
              { label: "AI javoblari",      val: `${messages.filter(m=>m.role==='assistant' && !m.typing).length} ta` },
              { label: "O'rganish vaqti",   val: "Faol" },
            ].map((r, i) => (
              <div key={i} className="flex justify-between text-xs py-2 border-b border-white/[0.04] last:border-0">
                <span className="text-[var(--color-muted)]">{r.label}</span>
                <span className="font-semibold text-brand-400">{r.val}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AIMentor;
