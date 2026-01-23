import React from 'react';

/**
 * Glassmorphic Card Component
 * Creates a frosted glass effect with optional hover animations
 */
const GlassCard = ({
  children,
  className = '',
  hover = true,
  as: Component = 'div',
  ...props
}) => (
  <Component
    className={`
      relative rounded-2xl p-6 sm:p-8 lg:p-10
      bg-gradient-to-br from-white/[0.08] to-white/[0.02]
      backdrop-blur-xl border border-white/[0.1]
      ${hover
        ? 'transition-all duration-500 hover:translate-y-[-4px] hover:border-primary-bright/30 hover:shadow-[0_0_30px_rgba(132,189,0,0.2)]'
        : ''}
      ${className}
    `}
    {...props}
  >
    {children}
  </Component>
);

export default GlassCard;
