import React from 'react';

/**
 * Glowing Button Component
 * Primary buttons have gradient background with glow effect
 * Secondary buttons are transparent with border
 */
const GlowButton = ({
  children,
  primary = true,
  onClick,
  type = 'button',
  className = '',
  disabled = false
}) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className={`
      relative group px-8 py-4 rounded-full font-semibold text-sm tracking-wide
      transition-all duration-300 transform hover:scale-105
      disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
      ${primary
        ? 'bg-gradient-to-r from-primary-dark via-primary-bright to-accent text-white'
        : 'bg-transparent border border-primary-bright/50 text-primary-bright hover:bg-primary-bright/10'}
      ${className}
    `}
  >
    <span className="relative z-10 flex items-center gap-2 justify-center">
      {children}
    </span>
    {primary && !disabled && (
      <div
        className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-dark via-primary-bright to-accent blur-xl opacity-50 group-hover:opacity-80 transition-opacity duration-300"
        aria-hidden="true"
      />
    )}
  </button>
);

export default GlowButton;
