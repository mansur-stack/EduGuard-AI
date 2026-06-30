import { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';

const variants = {
  brand:   'btn-brand',
  outline: 'btn-outline',
  ghost:   'btn-ghost',
  danger:  'px-6 py-3 rounded-xl font-semibold text-red-400 border border-red-500/30 hover:bg-red-500/10 transition-all duration-300 active:scale-95',
  success: 'px-6 py-3 rounded-xl font-semibold text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/10 transition-all duration-300 active:scale-95',
};

const sizes = {
  sm:  'px-3 py-1.5 text-xs',
  md:  'px-5 py-2.5 text-sm',
  lg:  'px-7 py-3.5 text-base',
  xl:  'px-9 py-4 text-lg',
  icon:'p-2',
};

const Button = forwardRef(({
  children,
  variant = 'brand',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = '',
  ...props
}, ref) => {
  const base = variants[variant] || variants.brand;
  const sz   = sizes[size] || '';

  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2 font-semibold
        ${base} ${sz}
        ${fullWidth ? 'w-full' : ''}
        ${disabled || loading ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <Loader2 size={16} className="animate-spin" />
      ) : leftIcon ? (
        <span className="shrink-0">{leftIcon}</span>
      ) : null}
      {children}
      {!loading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
});

Button.displayName = 'Button';
export default Button;
