import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { GlassCard } from '@/components/shared'

interface WideningGapChartProps {
  className?: string
}

// Data points for the diverging lines (Years 1-5)
const yearLabels = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5']

// Leaders: +3.4% productivity growth compounding
// Everyone else: +1.4% productivity growth compounding
// Gap: 40% compounding annually
const generateChartData = () => {
  const leaders = [100]
  const laggards = [100]

  for (let i = 1; i < 5; i++) {
    leaders.push(leaders[i - 1] * 1.034) // 3.4% growth
    laggards.push(laggards[i - 1] * 1.014) // 1.4% growth
  }

  return { leaders, laggards }
}

const chartData = generateChartData()

export function WideningGapChart({ className = '' }: WideningGapChartProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [animationProgress, setAnimationProgress] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  // Intersection observer for scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  // Animate progress when visible
  useEffect(() => {
    if (!isVisible) return

    let animationFrame: number
    const startTime = performance.now()
    const duration = 2000

    const animate = () => {
      const elapsed = performance.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // easeOutCubic
      setAnimationProgress(eased)

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [isVisible])

  // Calculate SVG path coordinates
  const width = 100
  const height = 60
  const padding = { top: 10, right: 5, bottom: 15, left: 5 }
  const chartWidth = width - padding.left - padding.right
  const chartHeight = height - padding.top - padding.bottom

  const minY = Math.min(...chartData.laggards)
  const maxY = Math.max(...chartData.leaders)
  const range = maxY - minY

  const getX = (index: number) => padding.left + (index / (yearLabels.length - 1)) * chartWidth
  const getY = (value: number) => padding.top + chartHeight - ((value - minY) / range) * chartHeight

  // Generate path with animation progress
  const generatePath = (data: number[], progress: number) => {
    const visiblePoints = Math.ceil(data.length * progress)
    let path = ''

    for (let i = 0; i < visiblePoints; i++) {
      const x = getX(i)
      const y = getY(data[i])
      if (i === 0) {
        path += `M ${x} ${y}`
      } else {
        path += ` L ${x} ${y}`
      }
    }

    return path
  }

  // Generate fill path between the two lines
  const generateFillPath = (progress: number) => {
    const visiblePoints = Math.ceil(chartData.leaders.length * progress)
    if (visiblePoints < 2) return ''

    let path = ''

    // Draw leaders line from left to right
    for (let i = 0; i < visiblePoints; i++) {
      const x = getX(i)
      const y = getY(chartData.leaders[i])
      if (i === 0) {
        path += `M ${x} ${y}`
      } else {
        path += ` L ${x} ${y}`
      }
    }

    // Draw laggards line from right to left (reversed)
    for (let i = visiblePoints - 1; i >= 0; i--) {
      const x = getX(i)
      const y = getY(chartData.laggards[i])
      path += ` L ${x} ${y}`
    }

    path += ' Z'
    return path
  }

  const leadersPath = generatePath(chartData.leaders, animationProgress)
  const laggardsPath = generatePath(chartData.laggards, animationProgress)
  const fillPath = generateFillPath(animationProgress)

  return (
    <div ref={containerRef} className={className}>
      <GlassCard
        padding="lg"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="text-xl font-semibold mb-4 text-center text-white">
          The Widening Productivity Gap
        </h3>

        {/* Legend */}
        <div className="flex justify-center gap-6 mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" style={{ color: 'var(--yoa-bright-green)' }} />
            <span className="text-sm" style={{ color: 'var(--yoa-bright-green)' }}>
              AI Leaders (+3.4%/yr)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingDown className="w-4 h-4" style={{ color: 'var(--yoa-cool-gray)' }} />
            <span className="text-sm" style={{ color: 'var(--yoa-cool-gray)' }}>
              Everyone Else (+1.4%/yr)
            </span>
          </div>
        </div>

        {/* SVG Chart */}
        <div className="relative w-full aspect-[5/3] max-w-lg mx-auto">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-full"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Grid lines */}
            {[0, 25, 50, 75, 100].map((pct) => (
              <line
                key={pct}
                x1={padding.left}
                y1={padding.top + (chartHeight * pct) / 100}
                x2={width - padding.right}
                y2={padding.top + (chartHeight * pct) / 100}
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth="0.3"
              />
            ))}

            {/* Year labels */}
            {yearLabels.map((label, i) => (
              <text
                key={label}
                x={getX(i)}
                y={height - 2}
                fill="var(--yoa-cool-gray)"
                fontSize="3"
                textAnchor="middle"
              >
                {label}
              </text>
            ))}

            {/* Gap fill area */}
            {fillPath && (
              <path
                d={fillPath}
                fill="url(#gapGradient)"
                opacity="0.2"
              />
            )}

            {/* Leaders line */}
            <path
              d={leadersPath}
              stroke="var(--yoa-bright-green)"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Laggards line */}
            <path
              d={laggardsPath}
              stroke="var(--yoa-cool-gray)"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Data points - Leaders */}
            {chartData.leaders.map((value, i) => {
              const pointProgress = i / (chartData.leaders.length - 1)
              if (animationProgress < pointProgress) return null
              return (
                <circle
                  key={`leader-${i}`}
                  cx={getX(i)}
                  cy={getY(value)}
                  r="1.5"
                  fill="var(--yoa-bright-green)"
                />
              )
            })}

            {/* Data points - Laggards */}
            {chartData.laggards.map((value, i) => {
              const pointProgress = i / (chartData.laggards.length - 1)
              if (animationProgress < pointProgress) return null
              return (
                <circle
                  key={`laggard-${i}`}
                  cx={getX(i)}
                  cy={getY(value)}
                  r="1.5"
                  fill="var(--yoa-cool-gray)"
                />
              )
            })}

            {/* Gradient definition */}
            <defs>
              <linearGradient id="gapGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="var(--yoa-bright-green)" />
                <stop offset="100%" stopColor="var(--yoa-cool-gray)" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Gap Indicator */}
        <motion.div
          className="mt-6 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 1.5 }}
        >
          <div
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full"
            style={{
              background:
                'linear-gradient(135deg, rgba(132, 189, 0, 0.15) 0%, rgba(0, 168, 107, 0.1) 100%)',
              border: '1px solid rgba(132, 189, 0, 0.3)',
            }}
          >
            <span style={{ color: 'var(--yoa-cool-gray)' }}>Gap grows</span>
            <span className="text-2xl font-bold" style={{ color: 'var(--yoa-bright-green)' }}>
              40%
            </span>
            <span style={{ color: 'var(--yoa-cool-gray)' }}>compounding annually</span>
          </div>
        </motion.div>

        {/* Productivity Numbers */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          <motion.div
            className="text-center p-4 rounded-xl"
            style={{ background: 'rgba(132, 189, 0, 0.1)' }}
            initial={{ opacity: 0, x: -20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 1.7 }}
          >
            <div className="text-2xl font-bold" style={{ color: 'var(--yoa-bright-green)' }}>
              +3.4%
            </div>
            <div className="text-xs mt-1" style={{ color: 'var(--yoa-cool-gray)' }}>
              Leaders productivity growth
            </div>
          </motion.div>

          <motion.div
            className="text-center p-4 rounded-xl"
            style={{ background: 'rgba(162, 170, 173, 0.1)' }}
            initial={{ opacity: 0, x: 20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 1.7 }}
          >
            <div className="text-2xl font-bold" style={{ color: 'var(--yoa-cool-gray)' }}>
              +1.4%
            </div>
            <div className="text-xs mt-1" style={{ color: 'var(--yoa-cool-gray)' }}>
              Everyone else growth
            </div>
          </motion.div>
        </div>
      </GlassCard>
    </div>
  )
}

export default WideningGapChart
