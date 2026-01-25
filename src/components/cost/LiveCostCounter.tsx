import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Activity, TrendingUp } from 'lucide-react'
import { GlassCard } from '@/components/shared'
import { formatNaira, costBreakdown } from '@/data/statistics'

interface LiveCostCounterProps {
  className?: string
}

// Calculate per-second rate: 11,800,000 / (365 * 24 * 3600) = ~0.374/second
const ANNUAL_TOTAL = 11800000
const PER_SECOND_RATE = ANNUAL_TOTAL / (365 * 24 * 3600) // ~0.374

export function LiveCostCounter({ className = '' }: LiveCostCounterProps) {
  const [currentValue, setCurrentValue] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const startTimeRef = useRef<number>(0)
  const containerRef = useRef<HTMLDivElement>(null)

  // Intersection observer to start counting when visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isVisible) {
          setIsVisible(true)
          startTimeRef.current = performance.now()
        }
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [isVisible])

  // Live counter update
  useEffect(() => {
    if (!isVisible) return

    const updateCounter = () => {
      const elapsed = (performance.now() - startTimeRef.current) / 1000
      setCurrentValue(elapsed * PER_SECOND_RATE)
    }

    // Update every 100ms for smooth animation
    const interval = setInterval(updateCounter, 100)
    updateCounter() // Initial update

    return () => clearInterval(interval)
  }, [isVisible])

  return (
    <div ref={containerRef} className={className}>
      <GlassCard
        className="text-center relative overflow-hidden"
        padding="xl"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Pulsing background glow */}
        <div
          className="absolute inset-0 opacity-20 animate-pulse-glow"
          style={{
            background: `radial-gradient(circle at 50% 50%, var(--yoa-bright-green) 0%, transparent 70%)`,
          }}
        />

        <div className="relative z-10">
          {/* Label */}
          <motion.p
            className="text-sm uppercase tracking-wider mb-2 font-medium"
            style={{ color: 'var(--yoa-cool-gray)' }}
            initial={{ opacity: 0, y: -10 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
          >
            Money Lost Since Page Load
          </motion.p>

          {/* Live Counter */}
          <motion.div
            className="text-5xl md:text-6xl lg:text-7xl font-bold glow-number mb-4"
            style={{ color: 'var(--yoa-bright-green)' }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {formatNaira(currentValue)}
          </motion.div>

          {/* Annual Total Context */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" style={{ color: 'var(--yoa-accent)' }} />
              <span style={{ color: 'var(--yoa-cool-gray)' }}>
                Annual Total:{' '}
                <span className="font-semibold text-white">{formatNaira(ANNUAL_TOTAL)}</span>
              </span>
            </div>
          </motion.div>

          {/* Real-time Indicator */}
          <motion.div
            className="flex items-center justify-center gap-2"
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <span className="relative flex h-2 w-2">
              <span
                className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                style={{ backgroundColor: 'var(--yoa-bright-green)' }}
              />
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ backgroundColor: 'var(--yoa-bright-green)' }}
              />
            </span>
            <span
              className="text-xs uppercase tracking-wider flex items-center gap-1"
              style={{ color: 'var(--yoa-cool-gray)' }}
            >
              <Activity className="w-3 h-3" />
              Updating in real time
            </span>
          </motion.div>

          {/* Rate indicator */}
          <motion.p
            className="text-xs mt-4"
            style={{ color: 'var(--yoa-cool-gray)', opacity: 0.7 }}
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 0.7 } : {}}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            {formatNaira(costBreakdown.perMinute)}/minute | {formatNaira(costBreakdown.perHour)}
            /hour | {formatNaira(costBreakdown.perDay)}/day
          </motion.p>
        </div>
      </GlassCard>
    </div>
  )
}

export default LiveCostCounter
