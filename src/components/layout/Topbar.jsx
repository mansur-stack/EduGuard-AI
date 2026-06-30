import { memo } from 'react';
import { Bell, Sun, Moon, Search } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';

const PAGE_META = {
  dashboard: { title: 'Dashboard',          sub: 'Akademik holatingizni kuzating' },
  mentor:    { title: 'AI Mentor',           sub: 'Har qanday savolingizga javob' },
  test:      { title: 'Test Generator',      sub: 'AI yordamida test yarating' },
  notes:     { title: 'Smart Notes',         sub: 'PDF yuklab konspekt oling' },
  planner:   { title: 'Study Planner',       sub: "AI haftalik o'qish rejasi" },
  dropout:   { title: 'Dropout Predictor',   sub: "Akademik xavfni aniqlang" },
  gpa:       { title: 'GPA Predictor',       sub: 'Kelajak GPA ni taxmin qiling' },
  notif:     { title: 'Bildirishnomalar',    sub: 'Eslatmalar va ogohlantirishlar' },
  students:  { title: 'Talabalar',           sub: 'Barcha talabalar holati' },
  report:    { title: 'Report Generator',    sub: 'Avtomatik hisobotlar' },
};

const Topbar = ({ activePage }) => {
  const { isDark, toggle } = useTheme();
  const { user } = useAuth();
  const meta = PAGE_META[activePage] || PAGE_META.dashboard;

  return (
    <header className="
      sticky top-0 z-30
      flex items-center justify-between
      px-6 py-4
      border-b border-white/[0.05]
      bg-[#0a0b14]/80 backdrop-blur-xl
    ">
      {/* Left */}
      <div>
        <h1 className="font-display font-semibold text-lg text-white">{meta.title}</h1>
        <p className="text-xs text-[var(--color-muted)] mt-0.5">{meta.sub}</p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Search (decorative) */}
        <button className="btn-ghost p-2 rounded-lg hidden sm:flex">
          <Search size={16} />
        </button>

        {/* Theme */}
        <button onClick={toggle} className="btn-ghost p-2 rounded-lg">
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notif */}
        <button className="btn-ghost p-2 rounded-lg relative">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-400 rounded-full" />
        </button>

        {/* User */}
        <div className="flex items-center gap-2 pl-2 border-l border-white/[0.06]">
          <Avatar initials={user?.avatar} size="sm" />
          <div className="hidden md:block">
            <div className="text-xs font-semibold text-white">{user?.name}</div>
            <div className="text-[10px] text-[var(--color-muted)]">{user?.year}</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default memo(Topbar);
