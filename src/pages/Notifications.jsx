import { useState } from 'react';
import { Bell, Sparkles } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { useClaude } from '@/hooks/useClaude';
import { SYSTEM_PROMPTS } from '@/services/claude';

const INITIAL = [
  { id:1, type:'exam',  icon:'📝', title:'Matematika imtihoni — 2 kun qoldi!', desc:"Ertaga soat 9:00, 301-xona. Hozircha 65% tayyor.", time:'Hozirgina', unread:true, color:'border-red-500' },
  { id:2, type:'risk',  icon:'🚨', title:'Risk darajangiz oshdi!',            desc:'Davomat 70% dan pastga tushdi.',                     time:'1 soat oldin', unread:true, color:'border-red-500' },
  { id:3, type:'task',  icon:'📋', title:"Fizika lab ishi muddati",           desc:"Bugun 23:59 gacha topshirish kerak.",                time:'2 soat oldin', unread:true, color:'border-yellow-500' },
  { id:4, type:'motiv', icon:'💪', title:"Zo'r! Bugun 2 soat o'qidingiz",      desc:"Matematika testida 80% natija!",                     time:'3 soat oldin', unread:false, color:'border-emerald-500' },
  { id:5, type:'class', icon:'🕐', title:"Dasturlash darsi — 30 daqiqa qoldi", desc:"207-xona, Prof. Karimov.",                            time:'Bugun, 13:30', unread:false, color:'border-brand-500' },
  { id:6, type:'motiv', icon:'🌟', title:"Haftalik maqsad 80% bajarildi!",     desc:"5 tadan 4 vazifa bajarildi.",                         time:'Kecha', unread:false, color:'border-emerald-500' },
];

const FILTERS = [
  { id:'all', label:'Barchasi' }, { id:'exam', label:'📝 Imtihon' },
  { id:'task', label:'📋 Vazifa' }, { id:'risk', label:'🚨 Xavf' },
  { id:'motiv', label:'💪 Motivatsiya' }, { id:'class', label:'🕐 Dars' },
];

const Notifications = () => {
  const [notifs, setNotifs] = useState(INITIAL);
  const [filter, setFilter] = useState('all');
  const [motiv, setMotiv] = useState('');
  const { send, loading } = useClaude();

  const filtered = filter === 'all' ? notifs : notifs.filter(n => n.type === filter);
  const unread = notifs.filter(n => n.unread).length;

  const markRead = (id) => setNotifs(prev => prev.map(n => n.id === id ? { ...n, unread: false } : n));
  const markAll = () => setNotifs(prev => prev.map(n => ({ ...n, unread: false })));

  const getMotiv = async () => {
    const result = await send([{ role: 'user', content: 'Motivatsion xabar' }], SYSTEM_PROMPTS.motivation);
    setMotiv(result || "Har bir kichik qadam katta maqsad sari olib boradi! 💪");
  };

  return (
    <div className="p-6 grid lg:grid-cols-[1fr_300px] gap-6">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Bell size={16} className="text-brand-400" />
            <span className="font-display font-semibold text-white">Bildirishnomalar</span>
            {unread > 0 && <Badge variant="red">{unread}</Badge>}
          </div>
          {unread > 0 && (
            <button onClick={markAll} className="text-xs text-brand-400 hover:underline">
              Barchasini o'qildi deb belgilash
            </button>
          )}
        </div>

        <div className="flex gap-1.5 mb-4 overflow-x-auto scrollbar-hide pb-1">
          {FILTERS.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`
                px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all
                ${filter === f.id ? 'bg-brand-500 text-white' : 'bg-white/[0.04] text-[var(--color-muted)] hover:text-white'}
              `}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {filtered.map(n => (
            <div
              key={n.id}
              onClick={() => markRead(n.id)}
              className={`
                glass p-4 flex gap-3 cursor-pointer transition-all duration-200
                hover:bg-white/[0.05]
                ${n.unread ? `border-l-2 ${n.color}` : 'opacity-60'}
              `}
            >
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center text-lg shrink-0">
                {n.icon}
              </div>
              <div className="flex-1">
                <div className={`text-sm font-semibold ${n.unread ? 'text-white' : 'text-[var(--color-muted)]'}`}>{n.title}</div>
                <div className="text-xs text-[var(--color-muted)] mt-0.5">{n.desc}</div>
              </div>
              <div className="text-[10px] text-[var(--color-muted)] shrink-0">{n.time}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Side */}
      <div className="space-y-4">
        <Card>
          <CardHeader>
            <Sparkles size={14} className="text-yellow-400" />
            <CardTitle className="!text-sm">AI Motivatsiya</CardTitle>
          </CardHeader>
          <div className="text-center py-4">
            <div className="text-3xl mb-3">✨</div>
            {motiv ? (
              <p className="text-sm italic text-[var(--color-text)] leading-relaxed">"{motiv}"</p>
            ) : (
              <p className="text-sm text-[var(--color-muted)]">AI dan motivatsiya oling!</p>
            )}
          </div>
          <Button fullWidth onClick={getMotiv} loading={loading} size="sm">
            💫 Yangi motivatsiya
          </Button>
        </Card>

        <Card>
          <CardHeader><CardTitle className="!text-sm">📊 Statistika</CardTitle></CardHeader>
          {[
            { label: 'Jami', val: notifs.length },
            { label: "O'qilmagan", val: unread },
            { label: 'Xavf', val: notifs.filter(n=>n.type==='risk').length },
          ].map((s, i) => (
            <div key={i} className="flex justify-between text-xs py-2 border-b border-white/[0.04] last:border-0">
              <span className="text-[var(--color-muted)]">{s.label}</span>
              <span className="font-bold text-brand-400">{s.val}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

export default Notifications;
