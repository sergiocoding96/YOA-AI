import { motion } from 'framer-motion'
import { forwardRef } from 'react'

interface SectionProps {
  children: React.ReactNode
  id?: string
  tag?: string
  tagColor?: 'green' | 'accent' | 'gray'
  className?: string
  containerClassName?: string
  fullWidth?: boolean
  noPadding?: boolean
}

const tagColors = {
  green: {
    bg: 'rgba(132,189,0,0.1)',
    border: 'rgba(132,189,0,0.2)',
    text: 'var(--yoa-bright-green)',
  },
  accent: {
    bg: 'rgba(0,168,107,0.1)',
    border: 'rgba(0,168,107,0.2)',
    text: 'var(--yoa-accent)',
  },
  gray: {
    bg: 'rgba(162,170,173,0.1)',
    border: 'rgba(162,170,173,0.2)',
    text: 'var(--yoa-cool-gray)',
  },
}

export const Section = forwardRef<HTMLElement, SectionProps>(
  (
    {
      children,
      id,
      tag,
      tagColor = 'green',
      className = '',
      containerClassName = '',
      fullWidth = false,
      noPadding = false,
    },
    ref
  ) => {
    const colors = tagColors[tagColor]

    return (
      <section ref={ref} id={id} className={`relative ${noPadding ? '' : 'section'} ${className}`}>
        <div className={`${fullWidth ? '' : 'container'} ${containerClassName}`}>
          {tag && (
            <motion.span
              className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-6"
              style={{
                backgroundColor: colors.bg,
                border: `1px solid ${colors.border}`,
                color: colors.text,
              }}
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              {tag}
            </motion.span>
          )}
          {children}
        </div>
      </section>
    )
  }
)

Section.displayName = 'Section'

// Section heading component
interface SectionHeadingProps {
  children: React.ReactNode
  subtitle?: string
  centered?: boolean
  className?: string
}

export function SectionHeading({
  children,
  subtitle,
  centered = true,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`${centered ? 'text-center' : ''} mb-12 ${className}`}>
      <motion.h2
        className="text-display text-3xl md:text-4xl lg:text-5xl text-white mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.h2>
      {subtitle && (
        <motion.p
          className="text-lg max-w-2xl mx-auto"
          style={{ color: 'var(--yoa-cool-gray)' }}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}

export default Section
