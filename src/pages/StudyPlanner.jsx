import { useState } from 'react';
import { CalendarDays, Sparkles } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useClaude } from '@/hooks/useClaude';
import { SYSTEM_PROMPTS } from '@/services/claude';

const DAYS_COLOR = ['#7c5cf6','#5af0c4','#f0c56b','#f06b6b','#34d399','#a78bfa','#fb923c'];

const StudyPlanner = () => {
  const [goal, setGoal] = useState('');
  const [plan, setPlan] = useState(null);
  const { sendJSON, loading } = useClaude();

  const generate = async () => {
    if (!goal.trim()) return;
    const prompt = `Talaba maqsadi: "${goal}". 7 kunlik o'qish rejasini tuz.
{"plan":[{"kun":"Dushanba","vazifalar":["vazifa1","vazifa2"],"soat":2}],"maslahat":"umumiy maslahat"}
O'zbek tilida, 7 kun uchun (Dushanba-Yakshanba).`;
    const data = await sendJSON(prompt, SYSTEM_PROMPTS.planner);
    if (data) setPlan(data);
  };

  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardHeader>
          <CalendarDays size={16} className="text-brand-400" />
          <CardTitle>AI Study Planner</CardTitle>
        </CardHeader>
        <div className="flex gap-3">
          <input
            className="input-field flex-1"
            placeholder="Maqsadingizni yozing (masalan: Matematika imtihoniga tayyorgarlik)"
            value={goal}
            onChange={e => setGoal(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !loading && generate()}
          />
          <Button onClick={generate} loading={loading} disabled={!goal.trim()}>
            <Sparkles size={15} /> Reja tuzish
          </Button>
        </div>
      </Card>

      {plan?.plan && (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {plan.plan.map((day, i) => (
              <div
                key={i}
                className="glass p-4 border-l-4"
                style={{ borderLeftColor: DAYS_COLOR[i % 7] }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-display font-semibold text-sm text-white">{day.kun}</span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ color: DAYS_COLOR[i%7], background: `${DAYS_COLOR[i%7]}20` }}>
                    {day.soat}s
                  </span>
                </div>
                <ul className="space-y-1.5">
                  {day.vazifalar?.map((v, j) => (
                    <li key={j} className="text-xs text-[var(--color-text)] flex gap-1.5">
                      <span style={{ color: DAYS_COLOR[i%7] }}>•</span> {v}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {plan.maslahat && (
            <Card className="bg-brand-500/5 border-brand-500/20">
              <CardHeader><CardTitle className="!text-sm">💡 AI Maslahat</CardTitle></CardHeader>
              <p className="text-sm text-[var(--color-text)] leading-relaxed">{plan.maslahat}</p>
            </Card>
          )}
        </>
      )}

      {!plan && !loading && (
        <div className="glass p-16 text-center">
          <div className="text-5xl mb-4">📅</div>
          <div className="text-[var(--color-muted)] text-sm">Maqsadingizni kiriting — AI haftalik reja tuzadi</div>
        </div>
      )}
    </div>
  );
};

export default StudyPlanner;
