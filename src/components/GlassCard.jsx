import React from 'react';

/**
 * Glassmorphic Card Component
 * Creates a frosted glass effect with generous padding for breathing room
 */
const GlassCard = ({
  children,
  className = '',
  hover = true,
  padding = 'default', // 'default', 'compact', 'spacious', 'none'
  as: Component = 'div',
  ...props
}) => {
  const paddingClasses = {
    none: '',
    compact: 'p-6 sm:p-8',
    default: 'p-8 sm:p-10 lg:p-12',
    spacious: 'p-10 sm:p-12 lg:p-16'
  };

  return (
    <Component
      className={`
        relative rounded-3xl
        ${paddingClasses[padding] || paddingClasses.default}
        bg-gradient-to-br from-white/[0.08] to-white/[0.02]
        backdrop-blur-xl border border-white/[0.1]
        ${hover
          ? 'transition-all duration-500 hover:translate-y-[-4px] hover:border-primary-bright/30 hover:shadow-[0_0_40px_rgba(132,189,0,0.15)]'
          : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </Component>
  );
};

export default GlassCard;
