import { Users, TrendingDown, TrendingUp } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '@/components/ui/Card';
import Avatar from '@/components/ui/Avatar';
import { RiskBadge } from '@/components/ui/Badge';
import { STUDENTS } from '@/constants';

const TeacherStudents = () => {
  const avgGpa = (STUDENTS.reduce((a,s) => a+s.gpa, 0) / STUDENTS.length).toFixed(2);
  const highRisk = STUDENTS.filter(s => s.risk > 60).length;

  return (
    <div className="p-6 space-y-6">
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'Jami talabalar', val: STUDENTS.length, icon: Users, color: 'text-brand-400' },
          { label: 'Yuqori xavf',    val: highRisk,         icon: TrendingDown, color: 'text-red-400' },
          { label: "O'rtacha GPA",   val: avgGpa,           icon: TrendingUp,   color: 'text-emerald-400' },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="glass p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-[var(--color-muted)]">{s.label}</span>
                <Icon size={16} className={s.color} />
              </div>
              <div className="font-display font-bold text-2xl text-white">{s.val}</div>
            </div>
          );
        })}
      </div>

      <Card className="!p-0 overflow-hidden">
        <div className="p-5 border-b border-white/[0.05]">
          <span className="font-display font-semibold text-white">👨‍🎓 Barcha talabalar</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-[var(--color-muted)] border-b border-white/[0.05]">
                <th className="px-5 py-3">Talaba</th>
                <th className="px-5 py-3">GPA</th>
                <th className="px-5 py-3">Davomat</th>
                <th className="px-5 py-3">Risk</th>
                <th className="px-5 py-3">Holat</th>
              </tr>
            </thead>
            <tbody>
              {STUDENTS.map(s => (
                <tr key={s.id} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar initials={s.avatar} size="xs" />
                      <span className="font-medium text-white">{s.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`font-display font-bold ${s.gpa>=3?'text-emerald-400':s.gpa>=2.5?'text-yellow-400':'text-red-400'}`}>{s.gpa}</span>
                  </td>
                  <td className="px-5 py-3.5 text-[var(--color-muted)]">{s.att}%</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${s.risk}%`, background: s.risk<30?'#4ade80':s.risk<60?'#fbbf24':'#f87171' }} />
                      </div>
                      <span className="text-xs font-semibold">{s.risk}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5"><RiskBadge risk={s.risk} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default TeacherStudents;
