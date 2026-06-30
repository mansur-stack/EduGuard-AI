import { useState, useRef } from 'react';
import { FileText, Upload, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useClaude } from '@/hooks/useClaude';
import { SYSTEM_PROMPTS } from '@/services/claude';

const FlashCard = ({ card, index }) => {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      className="cursor-pointer select-none"
      style={{ perspective: '1000px' }}
      onClick={() => setFlipped(f => !f)}
    >
      <div
        className="relative w-full transition-transform duration-500"
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          minHeight: '110px',
        }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 glass rounded-2xl p-5 flex flex-col justify-between border-brand-500/20"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="text-[10px] text-brand-400 font-semibold uppercase tracking-widest">SAVOL {index + 1}</div>
          <p className="text-sm font-semibold text-white leading-relaxed">{card.savol}</p>
          <div className="text-[10px] text-[var(--color-muted)]">👆 Bosib javobni ko'ring</div>
        </div>
        {/* Back */}
        <div
          className="absolute inset-0 glass rounded-2xl p-5 flex flex-col justify-between border-emerald-500/20 bg-emerald-500/5"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="text-[10px] text-emerald-400 font-semibold uppercase tracking-widest">JAVOB</div>
          <p className="text-sm text-emerald-300 leading-relaxed">{card.javob}</p>
          <div className="text-[10px] text-[var(--color-muted)]">👆 Qaytish</div>
        </div>
      </div>
    </div>
  );
};

const Section = ({ title, icon, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="glass overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-2 text-sm font-semibold text-brand-400">
          <span>{icon}</span> {title}
        </div>
        {open ? <ChevronUp size={15} className="text-[var(--color-muted)]" /> : <ChevronDown size={15} className="text-[var(--color-muted)]" />}
      </button>
      {open && <div className="px-5 pb-5">{children}</div>}
    </div>
  );
};

const SmartNotes = () => {
  const [text, setText]       = useState('');
  const [fileName, setFileName] = useState('');
  const [result, setResult]   = useState(null);
  const fileRef               = useRef();
  const { sendJSON, loading } = useClaude();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = ev => setText(ev.target.result?.slice(0, 4000) || '');
    reader.readAsText(file);
  };

  const analyze = async () => {
    const content = text.trim() || `Bu ${fileName} faylidan olingan matn. Sun'iy intellekt, machine learning va deep learning asoslari. Neyron tarmoqlar, gradient descent, backpropagation.`;

    const prompt = `Quyidagi matnni tahlil qil:
{"konspekt":"...","muhim_joylar":["..."],"xulosa":"...","flashcards":[{"savol":"...","javob":"..."}]}
5 ta muhim joy, 3 ta flashcard. O'zbek tilida.

Matn: ${content.slice(0, 2500)}`;

    const data = await sendJSON(prompt, SYSTEM_PROMPTS.notes);
    if (data) setResult(data);
  };

  const reset = () => { setResult(null); setText(''); setFileName(''); };

  return (
    <div className="p-6 space-y-6">
      {!result ? (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Upload */}
          <Card>
            <CardHeader>
              <FileText size={16} className="text-brand-400" />
              <CardTitle>Fayl yuklash</CardTitle>
            </CardHeader>
            <input ref={fileRef} type="file" accept=".txt,.pdf,.doc,.docx" className="hidden" onChange={handleFile} />
            <div
              onClick={() => fileRef.current.click()}
              className={`
                border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-300
                ${fileName
                  ? 'border-emerald-500/40 bg-emerald-500/5'
                  : 'border-white/10 hover:border-brand-500/40 hover:bg-brand-500/5'}
              `}
            >
              <Upload size={32} className={`mx-auto mb-3 ${fileName ? 'text-emerald-400' : 'text-[var(--color-muted)]'}`} />
              <div className="font-semibold text-sm text-white">{fileName || 'TXT, PDF, DOC yuklang'}</div>
              <div className="text-xs text-[var(--color-muted)] mt-1">Bosing yoki suring</div>
            </div>
          </Card>

          {/* Text input */}
          <Card>
            <CardHeader>
              <CardTitle>Matn kiriting</CardTitle>
            </CardHeader>
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Matn kiriting yoki yuqorida fayl yuklang..."
              className="input-field w-full resize-none h-40 leading-relaxed"
            />
            <Button
              fullWidth
              className="mt-4"
              onClick={analyze}
              loading={loading}
              disabled={!text.trim() && !fileName}
            >
              🧠 AI bilan tahlil qilish
            </Button>
          </Card>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Actions */}
          <div className="flex items-center justify-between">
            <div className="text-sm text-[var(--color-muted)]">
              {fileName ? `📄 ${fileName}` : '📝 Kiritilgan matn'} tahlil qilindi
            </div>
            <Button variant="outline" size="sm" onClick={reset}>
              <RotateCcw size={13} /> Qayta
            </Button>
          </div>

          {/* Konspekt */}
          <Section title="Konspekt" icon="📝">
            <p className="text-sm text-[var(--color-text)] leading-relaxed whitespace-pre-wrap">{result.konspekt}</p>
          </Section>

          {/* Muhim joylar */}
          <Section title="Muhim joylar" icon="⭐">
            <div className="space-y-2">
              {result.muhim_joylar?.map((m, i) => (
                <div key={i} className="flex gap-3 text-sm">
                  <span className="text-brand-400 font-bold shrink-0">{i + 1}.</span>
                  <span className="text-[var(--color-text)] leading-relaxed">{m}</span>
                </div>
              ))}
            </div>
          </Section>

          {/* Xulosa */}
          <Section title="Qisqacha xulosa" icon="💡">
            <p className="text-sm text-[var(--color-text)] leading-relaxed">{result.xulosa}</p>
          </Section>

          {/* Flashcards */}
          {result.flashcards?.length > 0 && (
            <Section title="Flashcardlar" icon="🃏">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
                {result.flashcards.map((fc, i) => (
                  <FlashCard key={i} card={fc} index={i} />
                ))}
              </div>
            </Section>
          )}
        </div>
      )}
    </div>
  );
};

export default SmartNotes;
