import { useState } from 'react';
import { FlaskConical, RefreshCw, CheckCircle, XCircle } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useClaude } from '@/hooks/useClaude';
import { SYSTEM_PROMPTS } from '@/services/claude';

const SUBJECTS = ['Matematika','Fizika','Kimyo','Biologiya','Dasturlash','Ingliz tili','Tarix','Geografiya'];

const ScoreRing = ({ score, total }) => {
  const pct = total > 0 ? score / total : 0;
  const r = 42;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct);
  const color = pct >= 0.8 ? '#5af0c4' : pct >= 0.6 ? '#fbbf24' : '#f06b6b';

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="100" height="100" viewBox="0 0 100 100" className="-rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="9" />
        <circle
          cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="9"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="font-display font-bold text-xl text-white">{Math.round(pct * 100)}%</div>
        <div className="text-[10px] text-[var(--color-muted)]">natija</div>
      </div>
    </div>
  );
};

const TestGenerator = () => {
  const [subject, setSubject]   = useState('Matematika');
  const [topic, setTopic]       = useState('');
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers]   = useState({});
  const [checked, setChecked]   = useState(false);
  const [score, setScore]       = useState(0);
  const { sendJSON, loading }   = useClaude();

  const generate = async () => {
    if (!topic.trim()) return;
    setQuestions([]);
    setAnswers({});
    setChecked(false);

    const prompt = `"${subject}" fanidan "${topic}" mavzusida 5 ta test savol yarat.
JSON: [{"q":"...","options":["A...","B...","C...","D..."],"answer":0}]
"answer" — to'g'ri indeks (0-3). O'zbek tilida.`;

    const data = await sendJSON(prompt, SYSTEM_PROMPTS.testGen);
    if (Array.isArray(data)) setQuestions(data);
  };

  const check = () => {
    let c = 0;
    questions.forEach((q, i) => { if (answers[i] === q.answer) c++; });
    setScore(c);
    setChecked(true);
  };

  const optionClass = (qi, oi) => {
    const base = 'flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all duration-200 text-sm ';
    if (!checked) {
      return base + (answers[qi] === oi
        ? 'border-brand-500/60 bg-brand-500/15 text-white'
        : 'border-white/[0.06] bg-white/[0.02] text-[var(--color-muted)] hover:border-brand-500/30 hover:text-white');
    }
    if (oi === questions[qi].answer)   return base + 'border-emerald-500/60 bg-emerald-500/10 text-emerald-400';
    if (answers[qi] === oi)            return base + 'border-red-500/60 bg-red-500/10 text-red-400';
    return base + 'border-white/[0.04] text-[var(--color-muted)]';
  };

  const reset = () => { setQuestions([]); setAnswers({}); setChecked(false); setScore(0); setTopic(''); };

  return (
    <div className="p-6 space-y-6">
      {/* Controls */}
      <Card>
        <CardHeader>
          <FlaskConical size={16} className="text-brand-400" />
          <CardTitle>AI Test Generator</CardTitle>
        </CardHeader>
        <div className="flex flex-wrap gap-3">
          <select
            value={subject}
            onChange={e => setSubject(e.target.value)}
            className="input-field w-auto"
          >
            {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <input
            className="input-field flex-1 min-w-[200px]"
            placeholder="Mavzu kiriting (masalan: Kvadrat tenglamalar)"
            value={topic}
            onChange={e => setTopic(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !loading && generate()}
          />
          <Button onClick={generate} loading={loading} disabled={!topic.trim()}>
            ⚡ Test yaratish
          </Button>
        </div>
      </Card>

      {/* Questions */}
      {questions.length > 0 && (
        <div className="space-y-4">
          {questions.map((q, qi) => (
            <Card key={qi}>
              <div className="text-xs text-[var(--color-muted)] font-medium mb-2 uppercase tracking-wide">
                Savol {qi + 1} / {questions.length}
              </div>
              <p className="text-white font-medium mb-4 leading-relaxed">{q.q}</p>
              <div className="space-y-2">
                {q.options.map((opt, oi) => (
                  <div
                    key={oi}
                    className={optionClass(qi, oi)}
                    onClick={() => !checked && setAnswers(prev => ({ ...prev, [qi]: oi }))}
                  >
                    <div className={`
                      w-6 h-6 rounded-full border-2 shrink-0 flex items-center justify-center text-xs font-bold
                      ${answers[qi] === oi && !checked ? 'border-brand-400 bg-brand-400 text-white' : 'border-current'}
                      ${checked && oi === q.answer ? 'border-emerald-400 bg-emerald-400 text-white' : ''}
                      ${checked && answers[qi] === oi && oi !== q.answer ? 'border-red-400 bg-red-400 text-white' : ''}
                    `}>
                      {['A','B','C','D'][oi]}
                    </div>
                    <span className="flex-1">{opt}</span>
                    {checked && oi === q.answer && <CheckCircle size={16} className="text-emerald-400 shrink-0" />}
                    {checked && answers[qi] === oi && oi !== q.answer && <XCircle size={16} className="text-red-400 shrink-0" />}
                  </div>
                ))}
              </div>
            </Card>
          ))}

          {/* Actions */}
          {!checked ? (
            <Button
              fullWidth
              disabled={Object.keys(answers).length < questions.length}
              onClick={check}
              variant="brand"
            >
              ✅ Natijani tekshirish
            </Button>
          ) : (
            <Card className="bg-gradient-to-r from-brand-500/10 to-emerald-500/5 border-brand-500/20">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <ScoreRing score={score} total={questions.length} />
                <div className="flex-1">
                  <div className="font-display font-bold text-2xl text-white mb-1">
                    {score}/{questions.length} to'g'ri
                  </div>
                  <div className={`text-sm font-semibold mb-3 ${score >= 4 ? 'text-emerald-400' : score >= 3 ? 'text-yellow-400' : 'text-red-400'}`}>
                    {score >= 4 ? "🎉 A'lo natija!" : score >= 3 ? '👍 Qoniqarli' : '📚 Qayta o\'rganish kerak'}
                  </div>
                  <Button onClick={reset} variant="outline" size="sm">
                    <RefreshCw size={13} /> Yangi test
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      )}

      {!questions.length && !loading && (
        <div className="glass p-16 text-center">
          <div className="text-5xl mb-4">🧪</div>
          <div className="text-[var(--color-muted)] text-sm">Mavzu kiriting va AI test yaratsin</div>
        </div>
      )}
    </div>
  );
};

export default TestGenerator;
