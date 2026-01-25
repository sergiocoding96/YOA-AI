import { motion } from 'framer-motion'
import { GlassCard } from './GlassCard'
import { useScrollTriggeredCounter } from '@/hooks/useAnimatedCounter'

interface StatCardProps {
  value: string | number
  label: string
  description?: string
  source: string
  year?: number | string
  prefix?: string
  suffix?: string
  animate?: boolean
  animateEnd?: number
  delay?: number
  className?: string
}

export function StatCard({
  value,
  label,
  description,
  source,
  year,
  prefix = '',
  suffix = '',
  animate = false,
  animateEnd,
  delay = 0,
  className = '',
}: StatCardProps) {
  const shouldAnimate = animate && typeof animateEnd === 'number'

  const { formattedValue, ref } = useScrollTriggeredCounter({
    end: animateEnd ?? 0,
    duration: 2000,
    delay,
    easing: 'easeOut',
  })

  const displayValue = shouldAnimate ? formattedValue : value

  return (
    <GlassCard
      className={`text-center ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: delay / 1000 }}
    >
      <div ref={ref}>
        <motion.div
          className="text-4xl md:text-5xl font-bold mb-2 glow-text"
          style={{ color: 'var(--yoa-bright-green)' }}
        >
          {prefix}
          {displayValue}
          {suffix}
        </motion.div>

        <h3 className="text-lg font-semibold text-white mb-1">{label}</h3>

        {description && (
          <p className="text-sm mb-3" style={{ color: 'var(--yoa-cool-gray)' }}>
            {description}
          </p>
        )}

        <div className="source-citation">
          Source: {source}
          {year && ` ${year}`}
        </div>
      </div>
    </GlassCard>
  )
}

// Compact version for stat rows
export function StatCardCompact({
  value,
  label,
  description,
  source,
  year,
  className = '',
}: StatCardProps) {
  return (
    <motion.div
      className={`text-center p-4 ${className}`}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div
        className="text-3xl md:text-4xl font-bold mb-1"
        style={{ color: 'var(--yoa-bright-green)' }}
      >
        {value}
      </div>
      <p className="text-sm mb-1" style={{ color: 'var(--yoa-cool-gray)' }}>
        {description || label}
      </p>
      <div className="text-xs" style={{ color: 'var(--yoa-cool-gray)', opacity: 0.7 }}>
        {source}
        {year && ` ${year}`}
      </div>
    </motion.div>
  )
}

export default StatCard
