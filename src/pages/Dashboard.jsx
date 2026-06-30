import { useState, useEffect, memo } from 'react';
import { TrendingUp, TrendingDown, Calendar, BookOpen, AlertTriangle, CheckCircle, Zap } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import Badge, { RiskBadge } from '@/components/ui/Badge';
import { SUBJECTS } from '@/constants';
import { useAuth } from '@/context/AuthContext';

const STATS = [
  { label: 'GPA',               value: '3.2', change: '+0.3',  up: true,  icon: TrendingUp,    color: 'text-brand-400',   bg: 'bg-brand-500/10',   suffix: '/4.0' },
  { label: 'Davomat',           value: '87',  change: '-3%',   up: false, icon: Calendar,       color: 'text-yellow-400',  bg: 'bg-yellow-500/10',  suffix: '%' },
  { label: 'Risk darajasi',     value: '42',  change: 'O\'rta', up: false, icon: AlertTriangle, color: 'text-orange-400',  bg: 'bg-orange-500/10',  suffix: '%' },
  { label: 'Topshiriqlar',      value: '14',  change: '14/20', up: true,  icon: CheckCircle,    color: 'text-emerald-400', bg: 'bg-emerald-500/10', suffix: '' },
];

const TASKS = [
  { title: 'Matematika — Integral',        done: true,  day: 'Dushanba',  deadline: '08:00' },
  { title: 'Fizika — Lab ishi',            done: true,  day: 'Seshanba',  deadline: '10:00' },
  { title: 'Dasturlash — OOP loyiha',      done: false, day: 'Bugun',     deadline: '23:59', urgent: true },
  { title: 'Ingliz tili — Essay',          done: false, day: 'Ertaga',    deadline: '09:00' },
  { title: 'Kimyo — Test',                 done: false, day: 'Juma',      deadline: '14:00' },
];

const StatCard = memo(({ stat }) => {
  const Icon = stat.icon;
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), 100); return () => clearTimeout(t); }, []);

  return (
    <div className="glass glass-hover p-5 relative overflow-hidden group">
      <div className={`absolute inset-0 ${stat.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-[var(--color-muted)] uppercase tracking-wide">{stat.label}</span>
          <div className={`p-2 rounded-lg ${stat.bg}`}>
            <Icon size={14} className={stat.color} />
          </div>
        </div>
        <div className="flex items-end gap-1">
          <span className={`font-display font-bold text-3xl text-white transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
            {stat.value}
          </span>
          <span className="text-sm text-[var(--color-muted)] mb-1">{stat.suffix}</span>
        </div>
        <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${stat.up ? 'text-emerald-400' : 'text-red-400'}`}>
          {stat.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {stat.change}
        </div>
      </div>
    </div>
  );
});
StatCard.displayName = 'StatCard';

const Dashboard = () => {
  const { user } = useAuth();
  const [animated, setAnimated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 300); return () => clearTimeout(t); }, []);

  return (
    <div className="p-6 space-y-6">
      {/* Welcome */}
      <div className="glass p-6 bg-gradient-to-r from-brand-500/10 via-transparent to-emerald-500/5 border-brand-500/20">
        <div className="flex items-center gap-3 mb-1">
          <Zap size={18} className="text-brand-400" />
          <span className="text-sm text-brand-400 font-semibold">Bugun bilan ishlashni boshlang</span>
        </div>
        <h2 className="font-display text-xl font-bold text-white">
          Xush kelibsiz, {user?.name?.split(' ')[0]}! 👋
        </h2>
        <p className="text-sm text-[var(--color-muted)] mt-1">
          Sizning akademik ko'rsatkichlaringiz hozirgi holati
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s, i) => <StatCard key={i} stat={s} />)}
      </div>

      {/* Main grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Subjects */}
        <Card>
          <CardHeader>
            <BookOpen size={16} className="text-brand-400" />
            <CardTitle>Fanlar reytingi</CardTitle>
          </CardHeader>
          <div className="space-y-4">
            {SUBJECTS.map((s, i) => (
              <div key={s.id} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-sm flex items-center gap-2">
                    <span>{s.icon}</span>
                    <span className="text-white">{s.name}</span>
                  </span>
                  <span className="font-display font-bold text-sm" style={{ color: s.color }}>
                    {s.score}
                  </span>
                </div>
                <ProgressBar
                  value={s.score}
                  max={100}
                  color={s.color}
                  showValue={false}
                  animate={animated}
                />
              </div>
            ))}
          </div>
        </Card>

        {/* Tasks */}
        <Card>
          <CardHeader>
            <CheckCircle size={16} className="text-emerald-400" />
            <CardTitle>Haftalik vazifalar</CardTitle>
            <Badge variant="muted" className="ml-auto">
              {TASKS.filter(t => t.done).length}/{TASKS.length}
            </Badge>
          </CardHeader>
          <div className="space-y-0">
            {TASKS.map((task, i) => (
              <div key={i} className="flex items-center gap-3 py-3 border-b border-white/[0.04] last:border-0 group">
                <div className={`
                  w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-content-center
                  transition-all duration-300
                  ${task.done
                    ? 'bg-emerald-500 border-emerald-500'
                    : 'border-white/20 group-hover:border-brand-400'}
                `}>
                  {task.done && (
                    <svg className="w-3 h-3 text-white m-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`text-sm ${task.done ? 'line-through text-[var(--color-muted)]' : 'text-white'}`}>
                    {task.title}
                  </div>
                  <div className="text-xs text-[var(--color-muted)] mt-0.5">{task.day} — {task.deadline}</div>
                </div>
                {task.urgent && !task.done && (
                  <Badge variant="red">Bugun!</Badge>
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-white/[0.04]">
            <ProgressBar
              value={TASKS.filter(t => t.done).length}
              max={TASKS.length}
              label="Umumiy progress"
              color="#5af0c4"
              animate={animated}
            />
          </div>
        </Card>
      </div>

      {/* Risk Summary */}
      <div className="glass p-5 border-orange-500/20 bg-orange-500/5">
        <div className="flex items-center gap-3 mb-3">
          <AlertTriangle size={16} className="text-orange-400" />
          <span className="font-semibold text-sm text-orange-400">Akademik risk xulosasi</span>
          <RiskBadge risk={42} />
        </div>
        <p className="text-sm text-[var(--color-muted)] leading-relaxed">
          Davomat 70% chegarasiga yaqinlashmoqda. Kimyo fanida ko'rsatkich pastligi risk darajasini oshirmoqda.
          AI tavsiya: Haftalik 2 soat qo'shimcha tayyorgarlik kerak.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
