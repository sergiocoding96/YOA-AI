import { motion, type HTMLMotionProps } from 'framer-motion'
import { forwardRef } from 'react'

interface GlassCardProps extends Omit<HTMLMotionProps<'div'>, 'ref'> {
  children: React.ReactNode
  hover?: boolean
  glow?: boolean
  glowColor?: 'green' | 'accent' | 'gray'
  padding?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const paddingSizes = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
  xl: 'p-10',
}

const glowColors = {
  green: 'hover:shadow-[0_0_30px_rgba(132,189,0,0.2)]',
  accent: 'hover:shadow-[0_0_30px_rgba(0,168,107,0.2)]',
  gray: 'hover:shadow-[0_0_30px_rgba(162,170,173,0.15)]',
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  (
    {
      children,
      hover = true,
      glow = true,
      glowColor = 'green',
      padding = 'md',
      className = '',
      ...motionProps
    },
    ref
  ) => {
    const baseClasses = `
      relative rounded-2xl
      bg-gradient-to-br from-white/[0.08] to-white/[0.02]
      backdrop-blur-xl border border-white/[0.1]
      ${paddingSizes[padding]}
    `

    const hoverClasses = hover
      ? `
        transition-all duration-500
        hover:translate-y-[-4px]
        hover:border-[rgba(132,189,0,0.3)]
        ${glow ? glowColors[glowColor] : ''}
      `
      : ''

    return (
      <motion.div
        ref={ref}
        className={`${baseClasses} ${hoverClasses} ${className}`}
        {...motionProps}
      >
        {children}
      </motion.div>
    )
  }
)

GlassCard.displayName = 'GlassCard'

export default GlassCard
