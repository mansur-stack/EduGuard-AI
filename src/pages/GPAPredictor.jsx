import { useState, useEffect } from 'react';
import { TrendingUp, Sparkles } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useClaude } from '@/hooks/useClaude';
import { SUBJECTS } from '@/constants';

const GpaChart = ({ current, predicted }) => {
  const [animated, setAnimated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 200); return () => clearTimeout(t); }, [predicted]);

  const points = [current, current + (predicted - current) * 0.3, current + (predicted - current) * 0.6, predicted];
  const max = 4;
  const w = 600, h = 200, pad = 30;
  const stepX = (w - pad * 2) / (points.length - 1);

  const coords = points.map((v, i) => ({
    x: pad + i * stepX,
    y: h - pad - (v / max) * (h - pad * 2),
  }));

  const path = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');
  const areaPath = `${path} L ${coords[coords.length-1].x} ${h-pad} L ${coords[0].x} ${h-pad} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-44">
      <defs>
        <linearGradient id="gpaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c5cf6" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#7c5cf6" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[1,2,3,4].map(v => (
        <line key={v} x1={pad} y1={h-pad-(v/max)*(h-pad*2)} x2={w-pad} y2={h-pad-(v/max)*(h-pad*2)} stroke="rgba(255,255,255,0.05)" />
      ))}
      <path d={areaPath} fill="url(#gpaGrad)" style={{ opacity: animated ? 1 : 0, transition: 'opacity 1s ease' }} />
      <path
        d={path} fill="none" stroke="#7c5cf6" strokeWidth="3" strokeLinecap="round"
        style={{
          strokeDasharray: 1000,
          strokeDashoffset: animated ? 0 : 1000,
          transition: 'stroke-dashoffset 1.5s ease',
        }}
      />
      {coords.map((c, i) => (
        <circle key={i} cx={c.x} cy={c.y} r="5" fill={i === coords.length-1 ? '#5af0c4' : '#7c5cf6'}
          style={{ opacity: animated ? 1 : 0, transition: `opacity 0.4s ease ${i*0.2}s` }} />
      ))}
    </svg>
  );
};

const GPAPredictor = () => {
  const [predicted, setPredicted] = useState(3.4);
  const [insight, setInsight] = useState('');
  const { send, loading } = useClaude();
  const current = 2.9;

  const predict = async () => {
    const prompt = `Talaba hozirgi GPA: ${current}. Fanlar: ${SUBJECTS.map(s=>`${s.name}: ${s.score}`).join(', ')}.
Semestr oxirida GPA qancha bo'lishi mumkinligini va sababini 3 jumlada tushuntir. O'zbek tilida.`;
    const result = await send([{ role: 'user', content: prompt }], 'Sen GPA bashoratchi AI. Qisqa va aniq tushuntir.');
    if (result) setInsight(result);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="grid lg:grid-cols-3 gap-4">
        {[
          { label: 'Hozirgi GPA', value: current, color: '#7c5cf6' },
          { label: 'Prognoz GPA', value: predicted, color: '#5af0c4' },
          { label: "O'sish", value: `+${(predicted-current).toFixed(1)}`, color: '#fbbf24' },
        ].map((s, i) => (
          <div key={i} className="glass p-5 text-center">
            <div className="text-xs text-[var(--color-muted)] mb-2">{s.label}</div>
            <div className="font-display font-bold text-3xl" style={{ color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <TrendingUp size={16} className="text-emerald-400" />
          <CardTitle>GPA Prognoz Grafigi</CardTitle>
        </CardHeader>
        <GpaChart current={current} predicted={predicted} />
        <div className="flex justify-between text-xs text-[var(--color-muted)] mt-2 px-7">
          <span>Hozir</span><span>1-oy</span><span>2-oy</span><span>Semestr oxiri</span>
        </div>
      </Card>

      <Card>
        <CardHeader>
          <Sparkles size={15} className="text-yellow-400" />
          <CardTitle>AI Tahlil</CardTitle>
        </CardHeader>
        {insight ? (
          <p className="text-sm text-[var(--color-text)] leading-relaxed">{insight}</p>
        ) : (
          <p className="text-sm text-[var(--color-muted)]">AI tahlilini olish uchun tugmani bosing</p>
        )}
        <Button onClick={predict} loading={loading} className="mt-4" size="sm">
          🔮 AI tahlilini olish
        </Button>
      </Card>
    </div>
  );
};

export default GPAPredictor;
