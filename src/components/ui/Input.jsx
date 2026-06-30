import { forwardRef } from 'react';

const Input = forwardRef(({
  label,
  error,
  icon,
  rightElement,
  className = '',
  containerClass = '',
  ...props
}, ref) => (
  <div className={`space-y-1.5 ${containerClass}`}>
    {label && (
      <label className="block text-xs font-medium text-[var(--color-muted)] tracking-wide uppercase">
        {label}
      </label>
    )}
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]">
          {icon}
        </div>
      )}
      <input
        ref={ref}
        className={`
          input-field
          ${icon ? 'pl-10' : ''}
          ${rightElement ? 'pr-10' : ''}
          ${error ? 'border-red-500/50 focus:border-red-500/70' : ''}
          ${className}
        `}
        {...props}
      />
      {rightElement && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          {rightElement}
        </div>
      )}
    </div>
    {error && (
      <p className="text-xs text-red-400 flex items-center gap-1">
        <span>⚠</span> {error}
      </p>
    )}
  </div>
));

Input.displayName = 'Input';
export default Input;
