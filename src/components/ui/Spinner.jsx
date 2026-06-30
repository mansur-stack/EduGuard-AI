import { Loader2 } from 'lucide-react';

const Spinner = ({ size = 20, className = '' }) => (
  <Loader2 size={size} className={`animate-spin text-brand-400 ${className}`} />
);

export const LoadingScreen = () => (
  <div className="fixed inset-0 bg-[#0a0b14] flex flex-col items-center justify-center z-50 gap-4">
    <div className="relative">
      <div className="w-16 h-16 rounded-full bg-brand-500/20 animate-ping absolute inset-0" />
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center relative z-10">
        <Loader2 size={28} className="animate-spin text-white" />
      </div>
    </div>
    <div className="text-sm text-[var(--color-muted)] animate-pulse">Yuklanmoqda...</div>
  </div>
);

export const SkeletonCard = () => (
  <div className="glass p-6 space-y-4">
    <div className="skeleton h-4 w-2/3 rounded" />
    <div className="skeleton h-8 w-1/2 rounded" />
    <div className="skeleton h-3 w-full rounded" />
    <div className="skeleton h-3 w-4/5 rounded" />
  </div>
);

export default Spinner;
