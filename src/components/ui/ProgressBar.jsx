import { useEffect, useState } from 'react';

const ProgressBar = ({ value = 0, max = 100, color, label, showValue = true, animate = true, height = 'h-2', className = '' }) => {
  const [width, setWidth] = useState(animate ? 0 : value);
  const pct = Math.min(Math.round((value / max) * 100), 100);

  useEffect(() => {
    if (!animate) { setWidth(pct); return; }
    const t = setTimeout(() => setWidth(pct), 100);
    return () => clearTimeout(t);
  }, [pct, animate]);

  const barColor = color || (pct >= 70 ? '#5af0c4' : pct >= 40 ? '#f0c56b' : '#f06b6b');

  return (
    <div className={`space-y-1.5 ${className}`}>
      {(label || showValue) && (
        <div className="flex justify-between items-center">
          {label && <span className="text-xs text-[var(--color-muted)]">{label}</span>}
          {showValue && <span className="text-xs font-semibold" style={{ color: barColor }}>{pct}%</span>}
        </div>
      )}
      <div className={`${height} bg-white/5 rounded-full overflow-hidden`}>
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%`, background: barColor }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
