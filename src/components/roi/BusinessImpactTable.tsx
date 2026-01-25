import { useEffect, useRef, useState, useMemo } from 'react'
import { motion, useInView } from 'framer-motion'
import { GlassCard, AnimatedCounter } from '@/components/shared'
import { formatNaira } from '@/data/statistics'
import { ArrowRight, TrendingUp, Clock, Users, FileStack } from 'lucide-react'
import type { ROIResults } from './ROICalculator'

interface BusinessImpactTableProps {
  results: ROIResults
}

interface ImpactMetric {
  metric: string
  before: string | number
  after: string | number
  icon: React.ReactNode
  animateBefore?: number
  animateAfter?: number
  suffix?: string
  prefix?: string
  improvement?: string
}

export function BusinessImpactTable({ results }: BusinessImpactTableProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true)
    }
  }, [isInView, hasAnimated])

  const metrics: ImpactMetric[] = useMemo(() => {
    // Calculate dynamic values based on results
    const monthlyCapacityIncrease =
      Math.round(100 * (results.totalHoursSaved / (12 * 160)) * 100) / 100
    const newCapacity = Math.round(100 + 100 * monthlyCapacityIncrease)
    const revenueOpportunity = results.annualValue

    return [
      {
        metric: 'Coverage query time',
        before: '20 min',
        after: '3 min',
        icon: <Clock className="w-4 h-4" />,
        improvement: '85% faster',
      },
      {
        metric: 'Senior staff interruptions',
        before: '8/day',
        after: '2/day',
        icon: <Users className="w-4 h-4" />,
        improvement: '75% reduction',
      },
      {
        metric: 'Claims capacity',
        before: 100,
        after: newCapacity > 100 ? Math.min(newCapacity, 210) : 110,
        icon: <FileStack className="w-4 h-4" />,
        animateBefore: 100,
        animateAfter: newCapacity > 100 ? Math.min(newCapacity, 210) : 110,
        suffix: '/month',
        improvement: `+${Math.min(newCapacity, 210) - 100}% capacity`,
      },
      {
        metric: 'Revenue opportunity',
        before: 'Baseline',
        after: revenueOpportunity,
        icon: <TrendingUp className="w-4 h-4" />,
        prefix: '+',
        improvement: 'Annual savings',
      },
    ]
  }, [results])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  }

  return (
    <GlassCard padding="lg" hover={false} className="overflow-hidden" ref={containerRef}>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg" style={{ backgroundColor: 'rgba(132, 189, 0, 0.15)' }}>
          <TrendingUp className="w-5 h-5" style={{ color: 'var(--yoa-bright-green)' }} />
        </div>
        <h3 className="text-lg font-semibold text-white">Business Impact</h3>
      </div>

      {/* Table Header */}
      <div
        className="grid grid-cols-12 gap-2 pb-3 mb-2 border-b"
        style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}
      >
        <div className="col-span-4 md:col-span-5">
          <span
            className="text-xs font-medium uppercase tracking-wider"
            style={{ color: 'var(--yoa-cool-gray)' }}
          >
            Metric
          </span>
        </div>
        <div className="col-span-3 text-center">
          <span
            className="text-xs font-medium uppercase tracking-wider"
            style={{ color: 'var(--yoa-cool-gray)' }}
          >
            Before
          </span>
        </div>
        <div className="col-span-1 md:col-span-1" />
        <div className="col-span-4 md:col-span-3 text-center">
          <span
            className="text-xs font-medium uppercase tracking-wider"
            style={{ color: 'var(--yoa-bright-green)' }}
          >
            After
          </span>
        </div>
      </div>

      {/* Table Body */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={hasAnimated ? 'visible' : 'hidden'}
        className="space-y-1"
      >
        {metrics.map((item, index) => (
          <motion.div
            key={item.metric}
            variants={rowVariants}
            className="grid grid-cols-12 gap-2 py-3 items-center rounded-lg hover:bg-white/5 transition-colors duration-300"
          >
            {/* Metric Name */}
            <div className="col-span-4 md:col-span-5 flex items-center gap-2">
              <span style={{ color: 'var(--yoa-accent)' }}>{item.icon}</span>
              <span className="text-sm text-white font-medium">{item.metric}</span>
            </div>

            {/* Before Value */}
            <div className="col-span-3 text-center">
              <span
                className="text-sm font-medium px-2 py-1 rounded-md inline-block"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  color: 'var(--yoa-cool-gray)',
                }}
              >
                {typeof item.before === 'number' &&
                item.animateBefore !== undefined &&
                hasAnimated ? (
                  <AnimatedCounter
                    end={item.animateBefore}
                    duration={1500}
                    delay={index * 150}
                    triggerOnScroll={false}
                    suffix={item.suffix}
                  />
                ) : (
                  item.before
                )}
              </span>
            </div>

            {/* Arrow */}
            <div className="col-span-1 flex justify-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={hasAnimated ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.3 }}
              >
                <ArrowRight className="w-4 h-4" style={{ color: 'var(--yoa-bright-green)' }} />
              </motion.div>
            </div>

            {/* After Value */}
            <div className="col-span-4 md:col-span-3 text-center">
              <motion.span
                className="text-sm font-bold px-2 py-1 rounded-md inline-block"
                style={{
                  backgroundColor: 'rgba(132, 189, 0, 0.1)',
                  color: 'var(--yoa-bright-green)',
                  border: '1px solid rgba(132, 189, 0, 0.2)',
                }}
                initial={{ scale: 0.9 }}
                animate={hasAnimated ? { scale: 1 } : { scale: 0.9 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                {item.prefix || ''}
                {typeof item.after === 'number' ? (
                  item.animateAfter !== undefined && hasAnimated ? (
                    item.metric === 'Revenue opportunity' ? (
                      formatNaira(item.after)
                    ) : (
                      <AnimatedCounter
                        end={item.animateAfter}
                        duration={1500}
                        delay={index * 150}
                        triggerOnScroll={false}
                        suffix={item.suffix}
                      />
                    )
                  ) : (
                    `${item.after}${item.suffix || ''}`
                  )
                ) : (
                  item.after
                )}
              </motion.span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Summary Footer */}
      <motion.div
        className="mt-6 pt-4 border-t"
        style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}
        initial={{ opacity: 0, y: 10 }}
        animate={hasAnimated ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {metrics.slice(0, 3).map((item) => (
            <div key={item.metric} className="text-center">
              <p className="text-lg font-bold" style={{ color: 'var(--yoa-bright-green)' }}>
                {item.improvement}
              </p>
              <p className="text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
                {item.metric}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </GlassCard>
  )
}

export default BusinessImpactTable
