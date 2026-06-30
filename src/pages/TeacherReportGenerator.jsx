import { useState } from 'react';
import { BarChart3, Download } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import ProgressBar from '@/components/ui/ProgressBar';
import { RiskBadge } from '@/components/ui/Badge';
import { STUDENTS } from '@/constants';

const TYPES = [
  { id: 'dashboard', icon: '📊', name: 'Dashboard', desc: 'Vizual statistika' },
  { id: 'excel',     icon: '📗', name: 'Excel',     desc: 'Jadval hisoboti' },
  { id: 'pdf',       icon: '📄', name: 'PDF',       desc: 'Rasmiy hujjat' },
];

const ReportGenerator = () => {
  const [type, setType] = useState('dashboard');
  const [generated, setGenerated] = useState(false);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setGenerated(true);
    setLoading(false);
  };

  const downloadCSV = () => {
    const headers = ['Ism','GPA','Davomat','Risk','Holat'];
    const rows = STUDENTS.map(s => [s.name, s.gpa, `${s.att}%`, `${s.risk}%`, s.status]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'EduGuard_Hisobot.csv'; a.click();
  };

  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardHeader>
          <BarChart3 size={16} className="text-brand-400" />
          <CardTitle>Report Generator Agent</CardTitle>
        </CardHeader>
        <div className="grid sm:grid-cols-3 gap-3 mb-5">
          {TYPES.map(t => (
            <button
              key={t.id}
              onClick={() => setType(t.id)}
              className={`
                p-5 rounded-xl border text-center transition-all
                ${type === t.id ? 'border-brand-500/50 bg-brand-500/10' : 'border-white/[0.06] bg-white/[0.02] hover:border-white/[0.15]'}
              `}
            >
              <div className="text-2xl mb-2">{t.icon}</div>
              <div className="font-semibold text-sm text-white">{t.name}</div>
              <div className="text-xs text-[var(--color-muted)] mt-1">{t.desc}</div>
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <Button fullWidth onClick={generate} loading={loading}>⚡ Hisobot yaratish</Button>
          {generated && type === 'excel' && (
            <Button variant="outline" onClick={downloadCSV}><Download size={14} /> CSV</Button>
          )}
        </div>
      </Card>

      {generated && (
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader><CardTitle>
              {type === 'dashboard' ? '📊 Dashboard' : type === 'excel' ? '📗 Excel' : '📄 PDF'} ko'rinishi
            </CardTitle></CardHeader>

            {type === 'dashboard' && (
              <div className="space-y-4">
                {[
                  { l: 'Jami talabalar', v: '24' }, { l: "O'rtacha GPA", v: '2.87' },
                  { l: 'Yuqori xavf', v: '3 ta' }, { l: "O'rtacha davomat", v: '72.7%' },
                ].map((r,i) => (
                  <div key={i} className="flex justify-between text-sm py-2 border-b border-white/[0.04]">
                    <span className="text-[var(--color-muted)]">{r.l}</span>
                    <span className="font-bold text-brand-400">{r.v}</span>
                  </div>
                ))}
                {[
                  { fan: 'Matematika', ball: 64 }, { fan: 'Fizika', ball: 71 },
                  { fan: 'Dasturlash', ball: 83 }, { fan: 'Ingliz tili', ball: 69 },
                ].map((f,i) => (
                  <ProgressBar key={i} value={f.ball} label={f.fan} color="#7c5cf6" />
                ))}
              </div>
            )}

            {(type === 'excel' || type === 'pdf') && (
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead><tr className="text-left text-[var(--color-muted)]">
                    <th className="py-2">Ism</th><th>GPA</th><th>Davomat</th><th>Risk</th><th>Holat</th>
                  </tr></thead>
                  <tbody>
                    {STUDENTS.map(s => (
                      <tr key={s.id} className="border-t border-white/[0.04]">
                        <td className="py-2">{s.name}</td>
                        <td>{s.gpa}</td><td>{s.att}%</td><td>{s.risk}%</td>
                        <td><RiskBadge risk={s.risk} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>

          <Card>
            <CardHeader><CardTitle>🤖 AI Tahlil xulosasi</CardTitle></CardHeader>
            <div className="space-y-2.5">
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-sm text-red-400">
                🚨 2 ta talaba kritik holatda — zudlik bilan aralashuv kerak!
              </div>
              <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-sm text-yellow-400">
                ⚠️ Matematika eng zaif fan — o'rtacha 64 ball.
              </div>
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-400">
                ✅ Dasturlash fani yaxshi — 83 ball.
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ReportGenerator;
