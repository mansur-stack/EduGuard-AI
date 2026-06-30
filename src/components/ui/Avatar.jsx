const sizes = {
  xs: 'w-7 h-7 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-xl',
};

const Avatar = ({ initials, size = 'md', className = '' }) => (
  <div className={`
    ${sizes[size]} rounded-full
    bg-gradient-to-br from-brand-500 to-brand-600
    flex items-center justify-center
    font-bold text-white shrink-0
    ring-2 ring-brand-500/20
    ${className}
  `}>
    {initials}
  </div>
);

export default Avatar;
