const variants = {
  brand:   'bg-brand-500/15 text-brand-400 border-brand-500/20',
  emerald: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  red:     'bg-red-500/15 text-red-400 border-red-500/20',
  yellow:  'bg-yellow-500/15 text-yellow-400 border-yellow-500/20',
  muted:   'bg-white/5 text-[var(--color-muted)] border-white/10',
};

const Badge = ({ children, variant = 'brand', dot = false, className = '' }) => (
  <span className={`
    inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border
    ${variants[variant] || variants.brand}
    ${className}
  `}>
    {dot && <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />}
    {children}
  </span>
);

export const RiskBadge = ({ risk }) => {
  if (risk < 30) return <Badge variant="emerald" dot>🟢 Past xavf</Badge>;
  if (risk < 60) return <Badge variant="yellow" dot>🟡 O'rta xavf</Badge>;
  return <Badge variant="red" dot>🔴 Yuqori xavf</Badge>;
};

export default Badge;
