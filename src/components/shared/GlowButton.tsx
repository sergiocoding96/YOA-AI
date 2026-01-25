import { motion, type HTMLMotionProps } from 'framer-motion'
import { forwardRef } from 'react'

interface GlowButtonProps extends Omit<HTMLMotionProps<'button'>, 'ref'> {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
  className?: string
}

const sizeClasses = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

export const GlowButton = forwardRef<HTMLButtonElement, GlowButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      icon,
      iconPosition = 'right',
      className = '',
      ...motionProps
    },
    ref
  ) => {
    const baseClasses = `
      relative group rounded-full font-semibold tracking-wide
      transition-all duration-300 transform
      flex items-center justify-center gap-2
      focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
      focus-visible:ring-offset-[#0a0a0a] focus-visible:ring-[var(--yoa-bright-green)]
      ${sizeClasses[size]}
      ${fullWidth ? 'w-full' : ''}
    `

    const variantClasses = {
      primary: `
        bg-gradient-to-r from-[var(--yoa-dark-green)] via-[var(--yoa-accent)] to-[var(--yoa-bright-green)]
        text-white hover:scale-105
      `,
      secondary: `
        bg-transparent border border-[var(--yoa-bright-green)]/50
        text-[var(--yoa-bright-green)] hover:bg-[var(--yoa-bright-green)]/10
        hover:border-[var(--yoa-bright-green)]
      `,
      ghost: `
        bg-transparent text-[var(--yoa-cool-gray)]
        hover:text-white hover:bg-white/5
      `,
    }

    return (
      <motion.button
        ref={ref}
        className={`${baseClasses} ${variantClasses[variant]} ${className}`}
        whileHover={{ scale: variant === 'primary' ? 1.05 : 1.02 }}
        whileTap={{ scale: 0.98 }}
        {...motionProps}
      >
        {/* Glow effect for primary button */}
        {variant === 'primary' && (
          <div
            className="absolute inset-0 rounded-full opacity-50 group-hover:opacity-80 transition-opacity duration-300 blur-xl -z-10"
            style={{
              background:
                'linear-gradient(to right, var(--yoa-dark-green), var(--yoa-accent), var(--yoa-bright-green))',
            }}
          />
        )}

        {/* Content */}
        <span className="relative z-10 flex items-center gap-2">
          {icon && iconPosition === 'left' && icon}
          {children}
          {icon && iconPosition === 'right' && icon}
        </span>
      </motion.button>
    )
  }
)

GlowButton.displayName = 'GlowButton'

export default GlowButton
