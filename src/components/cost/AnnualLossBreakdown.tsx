import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { GlassCard } from '@/components/shared'
import { formatNaira } from '@/data/statistics'

interface BreakdownItem {
  name: string
  annual: number
  percentage: number
  description: string
  color: string
}

// Calculate breakdown with percentages matching the spec
const breakdownData: BreakdownItem[] = [
  {
    name: 'Senior Staff Interruptions',
    annual: 12300000,
    percentage: 42.7,
    description: '10-15 queries/day at 10 min each',
    color: 'var(--yoa-dark-green)',
  },
  {
    name: 'Information Retrieval Time',
    annual: 7300000,
    percentage: 25.3,
    description: '35% of workday searching',
    color: 'var(--yoa-bright-green)',
  },
  {
    name: 'Delayed Claims Processing',
    annual: 5400000,
    percentage: 18.8,
    description: 'Slower throughput, client waiting',
    color: 'var(--yoa-accent)',
  },
  {
    name: 'Knowledge Loss Risk',
    annual: 3800000,
    percentage: 13.2,
    description: 'When experienced staff leave',
    color: 'var(--yoa-cool-gray)',
  },
]

interface AnnualLossBreakdownProps {
  className?: string
}

export function AnnualLossBreakdown({ className = '' }: AnnualLossBreakdownProps) {
  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Intersection observer for scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className={className}>
      <GlassCard
        padding="lg"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="text-xl font-semibold mb-6 text-center" style={{ color: 'white' }}>
          Annual Cost Breakdown
        </h3>

        <div className="space-y-6">
          {breakdownData.map((item, index) => (
            <motion.div
              key={item.name}
              className="relative"
              initial={{ opacity: 0, x: -20 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              {/* Label Row */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-1">
                <div className="flex-1">
                  <span className="font-medium text-white text-sm sm:text-base">{item.name}</span>
                  <span
                    className="block sm:inline sm:ml-2 text-xs"
                    style={{ color: 'var(--yoa-cool-gray)' }}
                  >
                    {item.description}
                  </span>
                </div>
                <div className="flex items-center gap-2 sm:gap-4">
                  <span className="text-sm font-semibold" style={{ color: item.color }}>
                    {formatNaira(item.annual)}
                  </span>
                  <span
                    className="text-xs font-medium min-w-[45px] text-right"
                    style={{ color: 'var(--yoa-cool-gray)' }}
                  >
                    {item.percentage}%
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div
                className="h-3 sm:h-4 rounded-full overflow-hidden"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
              >
                <motion.div
                  className="h-full rounded-full relative"
                  style={{ backgroundColor: item.color }}
                  initial={{ width: 0 }}
                  animate={isVisible ? { width: `${item.percentage}%` } : { width: 0 }}
                  transition={{
                    duration: 1,
                    delay: index * 0.15,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                >
                  {/* Shimmer effect */}
                  <div
                    className="absolute inset-0 opacity-30"
                    style={{
                      background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)`,
                      animation: isVisible ? 'shimmer 2s ease-in-out infinite' : 'none',
                    }}
                  />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Total */}
        <motion.div
          className="mt-8 pt-6 border-t flex justify-between items-center"
          style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          <span className="font-semibold text-white">Total Annual Loss</span>
          <span
            className="text-2xl font-bold glow-text"
            style={{ color: 'var(--yoa-bright-green)' }}
          >
            {formatNaira(28800000)}
          </span>
        </motion.div>

        {/* Legend */}
        <motion.div
          className="mt-6 flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.7 }}
        >
          {breakdownData.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
                {item.name.split(' ')[0]}
              </span>
            </div>
          ))}
        </motion.div>
      </GlassCard>

      {/* CSS for shimmer animation */}
      <style>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  )
}

export default AnnualLossBreakdown
