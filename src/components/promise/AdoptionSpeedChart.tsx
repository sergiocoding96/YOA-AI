import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  ReferenceLine,
  Tooltip,
} from 'recharts'
import { StatCardCompact } from '@/components/shared'
import { adoptionStatsRow } from '@/data/statistics'

// S-curve logistic function for technology adoption
// Returns the penetration percentage at a given year
const logistic = (year: number, yearsToMassAdoption: number, maxPenetration: number = 100) => {
  const k = 6 / yearsToMassAdoption // Steepness factor
  const x = year - yearsToMassAdoption // Center the curve at 50% adoption point
  const penetration = maxPenetration / (1 + Math.exp(-k * x))
  return Math.min(penetration, maxPenetration)
}

// Generate unified chart data for all technologies across 0-25 year timeline
const generateChartData = () => {
  const data = []
  for (let year = 0; year <= 25; year += 0.5) {
    data.push({
      year,
      Internet: logistic(year, 12, 95),  // ~25 years to mass adoption
      Mobile: logistic(year, 8, 90),     // ~15 years to mass adoption
      Cloud: logistic(year, 6, 85),      // ~10 years to mass adoption
      AI: logistic(year, 2, 100),        // ~2-3 years to mass adoption (fastest)
    })
  }
  return data
}

const chartData = generateChartData()

// Custom tooltip component
interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{
    name: string
    value: number
    color: string
  }>
  label?: string | number
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null

  return (
    <div
      className="rounded-lg px-4 py-3 border"
      style={{
        backgroundColor: 'rgba(10, 10, 10, 0.95)',
        borderColor: 'var(--glass-border)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <p className="text-sm font-medium text-white mb-2">Year {label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span style={{ color: 'var(--yoa-cool-gray)' }}>{entry.name}:</span>
          <span className="font-medium text-white">{Math.round(entry.value)}%</span>
        </div>
      ))}
    </div>
  )
}

// Technology legend item
interface LegendItemProps {
  name: string
  color: string
  years: string
  isHighlighted?: boolean
  animationDelay?: number
}

function LegendItem({ name, color, years, isHighlighted, animationDelay = 0 }: LegendItemProps) {
  return (
    <motion.div
      className={`flex items-center gap-3 px-4 py-2 rounded-full ${isHighlighted ? 'border' : ''}`}
      style={{
        backgroundColor: isHighlighted ? 'rgba(132,189,0,0.1)' : 'transparent',
        borderColor: isHighlighted ? 'rgba(132,189,0,0.3)' : 'transparent',
      }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: animationDelay }}
    >
      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
      <div>
        <span
          className={`text-sm font-medium ${isHighlighted ? 'text-white' : ''}`}
          style={{ color: isHighlighted ? 'white' : 'var(--yoa-cool-gray)' }}
        >
          {name}
        </span>
        <span className="text-xs ml-2" style={{ color: 'var(--yoa-cool-gray)', opacity: 0.7 }}>
          {years}
        </span>
      </div>
    </motion.div>
  )
}

interface AdoptionSpeedChartProps {
  className?: string
}

export function AdoptionSpeedChart({ className = '' }: AdoptionSpeedChartProps) {
  const chartRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(chartRef, { once: true, margin: '-100px' })
  const [animationProgress, setAnimationProgress] = useState(0)

  // Animate chart drawing when in view
  useEffect(() => {
    if (!isInView) return

    const duration = 2000
    const startTime = Date.now()

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setAnimationProgress(eased)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView])

  // Filter chart data based on animation progress
  const visibleDataLength = Math.ceil(chartData.length * animationProgress)
  const visibleData = chartData.slice(0, visibleDataLength)

  return (
    <div ref={chartRef} className={className}>
      {/* Chart Title */}
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="text-heading text-2xl md:text-3xl text-white mb-2">
          Technology Adoption Speed
        </h3>
        <p style={{ color: 'var(--yoa-cool-gray)' }}>
          AI is being adopted faster than any previous technology wave
        </p>
      </motion.div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        <LegendItem name="Internet" color="#A2AAAD" years="~25 years" animationDelay={0.1} />
        <LegendItem name="Mobile" color="#00A86B" years="~15 years" animationDelay={0.2} />
        <LegendItem name="Cloud" color="#007B5F" years="~10 years" animationDelay={0.3} />
        <LegendItem
          name="AI"
          color="#84BD00"
          years="~2-3 years"
          isHighlighted
          animationDelay={0.4}
        />
      </div>

      {/* Chart Container */}
      <motion.div
        className="w-full h-[300px] md:h-[400px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 0.8 }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={visibleData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
            <XAxis
              dataKey="year"
              stroke="#A2AAAD"
              strokeOpacity={0.3}
              tick={{ fill: '#A2AAAD', fontSize: 12 }}
              tickLine={{ stroke: '#A2AAAD', strokeOpacity: 0.3 }}
              label={{
                value: 'Years from Introduction',
                position: 'bottom',
                fill: '#A2AAAD',
                fontSize: 12,
                offset: 0,
              }}
            />
            <YAxis
              domain={[0, 100]}
              stroke="#A2AAAD"
              strokeOpacity={0.3}
              tick={{ fill: '#A2AAAD', fontSize: 12 }}
              tickLine={{ stroke: '#A2AAAD', strokeOpacity: 0.3 }}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip content={<CustomTooltip />} />

            {/* 50% adoption reference line */}
            <ReferenceLine
              y={50}
              stroke="#84BD00"
              strokeDasharray="5 5"
              strokeOpacity={0.5}
              label={{
                value: '50% Market Adoption',
                position: 'right',
                fill: '#84BD00',
                fontSize: 11,
              }}
            />

            {/* Technology lines */}
            <Line
              type="monotone"
              dataKey="Internet"
              stroke="#A2AAAD"
              strokeWidth={2}
              dot={false}
              strokeOpacity={0.6}
            />
            <Line
              type="monotone"
              dataKey="Mobile"
              stroke="#00A86B"
              strokeWidth={2}
              dot={false}
              strokeOpacity={0.7}
            />
            <Line
              type="monotone"
              dataKey="Cloud"
              stroke="#007B5F"
              strokeWidth={2}
              dot={false}
              strokeOpacity={0.8}
            />
            <Line
              type="monotone"
              dataKey="AI"
              stroke="#84BD00"
              strokeWidth={3}
              dot={false}
              filter="drop-shadow(0 0 8px rgba(132,189,0,0.5))"
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Stats Row */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 pt-8 border-t"
        style={{ borderColor: 'var(--glass-border)' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {adoptionStatsRow.map((stat, index) => (
          <StatCardCompact
            key={stat.label}
            value={stat.value}
            label={stat.label}
            description={stat.description}
            source={stat.source}
            year={stat.year}
            className={index > 0 ? 'md:border-l md:border-white/10' : ''}
          />
        ))}
      </motion.div>
    </div>
  )
}

export default AdoptionSpeedChart
