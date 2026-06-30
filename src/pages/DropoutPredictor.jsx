import { useState } from 'react';
import { AlertTriangle, Search, Lightbulb } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { RiskBadge } from '@/components/ui/Badge';
import { useClaude } from '@/hooks/useClaude';
import { SYSTEM_PROMPTS } from '@/services/claude';

const Slider = ({ label, value, onChange, min, max, step = 1, suffix = '' }) => (
  <div className="mb-5">
    <div className="flex justify-between text-sm font-medium mb-2">
      <span className="text-white">{label}</span>
      <span className="text-brand-400 font-display font-bold">{value}{suffix}</span>
    </div>
    <input
      type="range" min={min} max={max} step={step} value={value}
      onChange={e => onChange(parseFloat(e.target.value))}
      className="w-full h-2 rounded-full bg-white/[0.08] accent-brand-500 cursor-pointer"
    />
  </div>
);

const RISK_FACTORS = [
  { label: 'GPA 2.5 dan past',        weight: '35%' },
  { label: 'Davomat 70% dan kam',     weight: '30%' },
  { label: 'Topshiriqlar bajarilmagan', weight: '20%' },
  { label: 'Past faollik',            weight: '15%' },
];

const DropoutPredictor = () => {
  const [gpa, setGpa] = useState(3.2);
  const [attendance, setAttendance] = useState(78);
  const [assignments, setAssignments] = useState(65);
  const [activeness, setActiveness] = useState(50);
  const [risk, setRisk] = useState(null);
  const [advice, setAdvice] = useState('');
  const { send, loading } = useClaude();

  const calc = async () => {
    const score = Math.round(
      (1 - gpa / 4) * 35 +
      (1 - attendance / 100) * 30 +
      (1 - assignments / 100) * 20 +
      (1 - activeness / 100) * 15
    );
    setRisk(score);

    const prompt = `Talaba: GPA ${gpa}/4.0, Davomat ${attendance}%, Topshiriqlar ${assignments}%, Faollik ${activeness}%, Risk ${score}%.
3-4 ta aniq, amaliy tavsiya ber.`;
    const result = await send([{ role: 'user', content: prompt }], SYSTEM_PROMPTS.dropout);
    if (result) setAdvice(result);
  };

  const level = risk === null ? null : risk < 30 ? 'low' : risk < 60 ? 'med' : 'high';
  const levelColor = { low: '#4ade80', med: '#fbbf24', high: '#f87171' }[level];

  return (
    <div className="p-6 grid lg:grid-cols-2 gap-6">
      {/* Inputs */}
      <Card>
        <CardHeader>
          <AlertTriangle size={16} className="text-orange-400" />
          <CardTitle>Dropout Predictor</CardTitle>
        </CardHeader>
        <p className="text-xs text-[var(--color-muted)] mb-5">
          Talaba ma'lumotlarini kiriting — AI xavf darajasini aniqlaydi
        </p>

        <Slider label="GPA" value={gpa} onChange={setGpa} min={0} max={4} step={0.1} />
        <Slider label="Davomat" value={attendance} onChange={setAttendance} min={0} max={100} suffix="%" />
        <Slider label="Topshiriqlar bajarish" value={assignments} onChange={setAssignments} min={0} max={100} suffix="%" />
        <Slider label="Faollik" value={activeness} onChange={setActiveness} min={0} max={100} suffix="%" />

        <Button fullWidth onClick={calc} loading={loading} className="mt-2">
          <Search size={15} /> Xavfni aniqlash
        </Button>

        <Card className="mt-6 !p-4 bg-white/[0.02]">
          <CardHeader><CardTitle className="!text-xs text-[var(--color-muted)] uppercase">Xavf omillari</CardTitle></CardHeader>
          {RISK_FACTORS.map((f, i) => (
            <div key={i} className="flex justify-between text-xs py-1.5">
              <span className="text-[var(--color-muted)]">{f.label}</span>
              <span className="font-semibold text-brand-400">{f.weight}</span>
            </div>
          ))}
        </Card>
      </Card>

      {/* Result */}
      <div className="space-y-4">
        {risk !== null ? (
          <>
            <Card>
              <CardHeader><CardTitle>📊 Natija</CardTitle><div className="ml-auto"><RiskBadge risk={risk} /></div></CardHeader>

              <div className="relative h-3 rounded-full mb-2 overflow-hidden" style={{ background: 'linear-gradient(90deg,#4ade80,#fbbf24,#f87171)' }}>
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border-4 shadow-lg transition-all duration-1000"
                  style={{ left: `${risk}%`, transform: 'translate(-50%,-50%)', borderColor: '#0a0b14' }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-[var(--color-muted)] mb-6">
                <span>Xavfsiz</span><span>O'rta</span><span>Xavfli</span>
              </div>

              <div className="text-center">
                <div className="font-display font-bold text-5xl" style={{ color: levelColor }}>{risk}%</div>
                <div className="text-xs text-[var(--color-muted)] mt-1">O'qishni tashlab ketish xavfi</div>
              </div>
            </Card>

            {advice && (
              <Card>
                <CardHeader>
                  <Lightbulb size={15} className="text-yellow-400" />
                  <CardTitle className="!text-sm">AI Tavsiyalar</CardTitle>
                </CardHeader>
                <p className="text-sm text-[var(--color-text)] leading-relaxed whitespace-pre-wrap">{advice}</p>
              </Card>
            )}
          </>
        ) : (
          <div className="glass p-16 text-center h-full flex flex-col items-center justify-center">
            <div className="text-5xl mb-4">🎯</div>
            <div className="text-[var(--color-muted)] text-sm">Ma'lumotlarni kiriting va xavfni aniqlang</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DropoutPredictor;
