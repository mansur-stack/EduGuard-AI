import { memo } from 'react';
import {
  LayoutDashboard, Bot, FlaskConical, FileText, CalendarDays,
  AlertTriangle, TrendingUp, Bell, Users, BarChart3,
  LogOut, ChevronRight,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import { STUDENT_PAGES, TEACHER_PAGES } from '@/constants';

const ICON_MAP = {
  LayoutDashboard, Bot, FlaskConical, FileText, CalendarDays,
  AlertTriangle, TrendingUp, Bell, Users, BarChart3,
};

const SidebarItem = memo(({ page, active, onClick }) => {
  const Icon = ICON_MAP[page.icon];
  return (
    <button
      onClick={() => onClick(page.id)}
      className={`nav-item w-full ${active ? 'active' : ''}`}
    >
      {Icon && <Icon size={17} className="shrink-0" />}
      <span className="flex-1 text-left">{page.label}</span>
      {active && <ChevronRight size={14} className="opacity-50" />}
    </button>
  );
});
SidebarItem.displayName = 'SidebarItem';

const Sidebar = ({ activePage, onPageChange }) => {
  const { user, logout } = useAuth();
  const pages = user?.role === 'teacher' || user?.role === 'admin' ? TEACHER_PAGES : STUDENT_PAGES;

  return (
    <aside className="
      fixed top-0 left-0 h-screen w-[220px] z-40
      bg-[#0d0e1a] border-r border-white/[0.05]
      flex flex-col
    ">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/[0.05]">
        <div className="font-display font-bold text-lg text-white">
          Edu<span className="text-brand-400">Guard</span> AI
        </div>
        <div className="text-[10px] text-[var(--color-muted)] mt-0.5 tracking-wide">
          Academic Intelligence Platform
        </div>
      </div>

      {/* Online badge */}
      <div className="px-5 py-3 border-b border-white/[0.05]">
        <Badge variant="emerald" dot>AI Online</Badge>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto scrollbar-hide px-3 py-3 space-y-0.5">
        {pages.map(page => (
          <SidebarItem
            key={page.id}
            page={page}
            active={activePage === page.id}
            onClick={onPageChange}
          />
        ))}
      </nav>

      {/* User */}
      <div className="border-t border-white/[0.05] p-4 space-y-3">
        <div className="flex items-center gap-3">
          <Avatar initials={user?.avatar} size="sm" />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-white truncate">{user?.name}</div>
            <div className="text-[11px] text-[var(--color-muted)] truncate">{user?.university}</div>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-[var(--color-muted)] hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
        >
          <LogOut size={14} />
          Chiqish
        </button>
      </div>
    </aside>
  );
};

export default memo(Sidebar);
