const Card = ({ children, className = '', hover = false, glow = false, ...props }) => (
  <div
    className={`
      glass p-6
      ${hover ? 'glass-hover cursor-pointer' : ''}
      ${glow ? 'shadow-glow-sm hover:shadow-glow' : ''}
      transition-all duration-300
      ${className}
    `}
    {...props}
  >
    {children}
  </div>
);

export const CardHeader = ({ children, className = '' }) => (
  <div className={`flex items-center gap-2 mb-5 ${className}`}>
    {children}
  </div>
);

export const CardTitle = ({ children, className = '' }) => (
  <h3 className={`font-display font-semibold text-white text-base ${className}`}>
    {children}
  </h3>
);

export default Card;
