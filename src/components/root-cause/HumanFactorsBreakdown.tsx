import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import {
  GraduationCap,
  Users,
  Briefcase,
  Shield,
  Lock,
  AlertTriangle,
  Quote,
  TrendingUp,
  TrendingDown,
} from 'lucide-react'
import { GlassCard } from '@/components/shared'
import { trustGapData, workflowRedesignStat } from '@/data/statistics'

// Pie chart data
const pieData = [
  { name: 'Human Factors', value: 63, color: 'var(--yoa-bright-green)' },
  { name: 'Other Factors', value: 37, color: 'rgba(162, 170, 173, 0.3)' },
]

// Breakdown item icons mapping
const breakdownIcons: Record<string, React.ElementType> = {
  'Insufficient training': GraduationCap,
  'Fear and lack of understanding': AlertTriangle,
  'Job displacement fears': Briefcase,
  'Governance/compliance concerns': Shield,
  'Security/privacy concerns': Lock,
}

// Quote data
const quotes = [
  {
    text: 'AI often fails not because of the technology, but because of the lack of adoption strategy.',
    source: 'Prosci',
  },
  {
    text: 'Winning with AI is a sociological challenge as much as a technological one.',
    source: 'BCG',
  },
  {
    text: 'The core barrier to scaling is not infrastructure, regulation, or talent. It is learning.',
    source: 'MIT 2025',
  },
]

// Animated Pie Chart component
function AnimatedPieChart() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  return (
    <motion.div
      ref={ref}
      className="relative w-full max-w-[280px] md:max-w-[320px] mx-auto"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="aspect-square">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius="60%"
              outerRadius="85%"
              paddingAngle={2}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
              animationBegin={isInView ? 0 : undefined}
              animationDuration={1500}
              onMouseEnter={(_, index) => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {pieData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  stroke="transparent"
                  style={{
                    filter:
                      activeIndex === index && index === 0
                        ? 'drop-shadow(0 0 12px rgba(132, 189, 0, 0.6))'
                        : 'none',
                    transition: 'filter 0.3s ease',
                  }}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <motion.span
          className="text-4xl md:text-5xl font-bold glow-number"
          style={{ color: 'var(--yoa-bright-green)' }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.5, ease: 'easeOut' }}
        >
          63%
        </motion.span>
        <motion.span
          className="text-sm md:text-base text-center px-4"
          style={{ color: 'var(--yoa-cool-gray)' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.4 }}
        >
          of AI failures are
          <br />
          human factors
        </motion.span>
      </div>

      {/* Source citation */}
      <motion.div
        className="text-center mt-4"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 1.2, duration: 0.4 }}
      >
        <span className="source-citation">Source: BCG 2025</span>
      </motion.div>
    </motion.div>
  )
}

// Breakdown item component
interface BreakdownItemProps {
  factor: string
  percentage?: number
  description?: string
  source: string
  index: number
  icon?: React.ElementType
  isSpecial?: boolean
}

function BreakdownItem({
  factor,
  percentage,
  description,
  source,
  index,
  icon: Icon,
  isSpecial = false,
}: BreakdownItemProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <GlassCard
        padding="sm"
        className={`flex items-start gap-4 ${isSpecial ? 'border-[var(--yoa-bright-green)]/30' : ''}`}
        hover={true}
        glow={true}
      >
        {/* Icon */}
        <div
          className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center"
          style={{
            backgroundColor: isSpecial ? 'rgba(132, 189, 0, 0.15)' : 'rgba(0, 168, 107, 0.1)',
            border: `1px solid ${isSpecial ? 'rgba(132, 189, 0, 0.3)' : 'rgba(0, 168, 107, 0.2)'}`,
          }}
        >
          {Icon && (
            <Icon
              className="w-5 h-5 md:w-6 md:h-6"
              style={{ color: isSpecial ? 'var(--yoa-bright-green)' : 'var(--yoa-accent)' }}
            />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2 flex-wrap">
            {percentage !== undefined && (
              <span
                className="text-xl md:text-2xl font-bold"
                style={{ color: 'var(--yoa-bright-green)' }}
              >
                {percentage}%
              </span>
            )}
            <span className="text-white font-medium text-sm md:text-base">{factor}</span>
          </div>
          {description && (
            <p className="text-xs md:text-sm mt-1" style={{ color: 'var(--yoa-cool-gray)' }}>
              {description}
            </p>
          )}
          <span className="source-citation">{source}</span>
        </div>
      </GlassCard>
    </motion.div>
  )
}

// Trust Gap visualization
function TrustGapVisualization() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      <GlassCard padding="md" className="border-[var(--yoa-accent)]/30">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5" style={{ color: 'var(--yoa-accent)' }} />
          <h4 className="text-white font-semibold">Trust Gap in AI Confidence</h4>
        </div>

        <div className="space-y-3">
          {trustGapData.levels.map((level, index) => {
            const isPositive = level.score > 0.5
            const barWidth = ((level.score + 2) / 4) * 100 // Scale from -2 to +2

            return (
              <motion.div
                key={level.role}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.15, duration: 0.4 }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm" style={{ color: 'var(--yoa-cool-gray)' }}>
                    {level.role}
                  </span>
                  <div className="flex items-center gap-1">
                    {isPositive ? (
                      <TrendingUp
                        className="w-3 h-3"
                        style={{ color: 'var(--yoa-bright-green)' }}
                      />
                    ) : (
                      <TrendingDown className="w-3 h-3" style={{ color: 'var(--yoa-cool-gray)' }} />
                    )}
                    <span
                      className="text-sm font-semibold"
                      style={{
                        color: isPositive ? 'var(--yoa-bright-green)' : 'var(--yoa-cool-gray)',
                      }}
                    >
                      +{level.score}
                    </span>
                  </div>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: isPositive
                        ? 'linear-gradient(90deg, var(--yoa-dark-green), var(--yoa-bright-green))'
                        : 'linear-gradient(90deg, var(--yoa-cool-gray), rgba(162, 170, 173, 0.5))',
                    }}
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${barWidth}%` } : {}}
                    transition={{ delay: 0.5 + index * 0.15, duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>

        <p
          className="text-xs mt-4 pt-3 border-t border-white/10"
          style={{ color: 'var(--yoa-cool-gray)' }}
        >
          Scale: -2 (no confidence) to +2 (high confidence)
        </p>
        <span className="source-citation">Source: BCG 2025</span>
      </GlassCard>
    </motion.div>
  )
}

// Quote Box component
interface QuoteBoxProps {
  text: string
  source: string
  index: number
}

function QuoteBox({ text, source, index }: QuoteBoxProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.5 }}
    >
      <GlassCard
        padding="md"
        className="relative overflow-hidden"
        hover={true}
        glow={true}
        glowColor="accent"
      >
        {/* Decorative quote icon */}
        <Quote
          className="absolute top-4 right-4 w-8 h-8 opacity-20"
          style={{ color: 'var(--yoa-bright-green)' }}
        />

        {/* Quote text */}
        <blockquote className="relative z-10">
          <p
            className="text-base md:text-lg italic leading-relaxed mb-4"
            style={{ color: 'rgba(255, 255, 255, 0.9)' }}
          >
            "{text}"
          </p>
          <footer>
            <cite className="not-italic font-semibold" style={{ color: 'var(--yoa-bright-green)' }}>
              - {source}
            </cite>
          </footer>
        </blockquote>

        {/* Decorative gradient line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1"
          style={{
            background:
              'linear-gradient(90deg, var(--yoa-dark-green), var(--yoa-accent), var(--yoa-bright-green))',
          }}
        />
      </GlassCard>
    </motion.div>
  )
}

export function HumanFactorsBreakdown() {
  return (
    <div className="space-y-12 md:space-y-16">
      {/* Main visual: Pie chart + breakdown grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Pie Chart */}
        <div className="flex flex-col items-center">
          <AnimatedPieChart />
        </div>

        {/* Breakdown items */}
        <div className="space-y-3">
          {/* Training stat */}
          <BreakdownItem
            factor="Insufficient training"
            percentage={38}
            source="MIT 2025"
            index={0}
            icon={breakdownIcons['Insufficient training']}
          />

          {/* Trust Gap - special card */}
          <TrustGapVisualization />

          {/* Workflow redesign stat */}
          <BreakdownItem
            factor={workflowRedesignStat.description || ''}
            source={`${workflowRedesignStat.source} ${workflowRedesignStat.year}`}
            index={2}
            icon={Users}
            isSpecial={true}
          />

          {/* Job displacement fears */}
          <BreakdownItem
            factor="Fear job displacement"
            percentage={29}
            source="Stanford 2025"
            index={3}
            icon={breakdownIcons['Job displacement fears']}
          />
        </div>
      </div>

      {/* Quote boxes */}
      <div>
        <motion.h3
          className="text-lg md:text-xl font-semibold text-white mb-6 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          What the experts say
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {quotes.map((quote, index) => (
            <QuoteBox key={index} text={quote.text} source={quote.source} index={index} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default HumanFactorsBreakdown
