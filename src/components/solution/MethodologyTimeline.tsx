import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { Search, Activity, Target, Cpu, Rocket, ChevronRight, CheckCircle2 } from 'lucide-react'
import { GlassCard } from '@/components/shared'
import { methodology } from '@/data/content'

// Icon mapping for each stage
const stageIcons: Record<string, React.ElementType> = {
  Discover: Search,
  Diagnose: Activity,
  Understand: Target,
  Build: Cpu,
  Adopt: Rocket,
}

// Stage colors
const stageColors = [
  { primary: 'var(--yoa-dark-green)', glow: 'rgba(0, 123, 95, 0.4)' },
  { primary: 'var(--yoa-accent)', glow: 'rgba(0, 168, 107, 0.4)' },
  { primary: '#4CAF50', glow: 'rgba(76, 175, 80, 0.4)' },
  { primary: 'var(--yoa-bright-green)', glow: 'rgba(132, 189, 0, 0.4)' },
  { primary: '#9CCC65', glow: 'rgba(156, 204, 101, 0.5)' },
]

interface StageCardProps {
  stage: (typeof methodology)[0]
  index: number
  isActive: boolean
  onActivate: () => void
}

function StageCard({ stage, index, isActive, onActivate }: StageCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const Icon = stageIcons[stage.name] || Search
  const colors = stageColors[index]
  const isLastStage = index === methodology.length - 1

  return (
    <motion.div
      ref={ref}
      className="relative"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.5 }}
      onMouseEnter={onActivate}
      onFocus={onActivate}
    >
      <GlassCard
        padding="md"
        hover={true}
        glow={true}
        className={`
          relative h-full cursor-pointer transition-all duration-500 flex flex-col
          ${isActive ? 'scale-[1.02] border-[var(--yoa-bright-green)]/50' : ''}
          ${isLastStage ? 'ring-2 ring-[var(--yoa-bright-green)]/30' : ''}
        `}
        style={{
          boxShadow: isActive ? `0 0 30px ${colors.glow}` : 'none',
          minHeight: '320px',
        }}
        tabIndex={0}
        role="button"
        aria-label={`Stage ${stage.stage}: ${stage.name}`}
      >
        {/* Stage number badge */}
        <div
          className="absolute -top-3 -left-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
          style={{
            backgroundColor: colors.primary,
            boxShadow: isActive ? `0 0 15px ${colors.glow}` : 'none',
          }}
        >
          {stage.stage}
        </div>

        {/* Special badge for last stage */}
        {isLastStage && (
          <motion.div
            className="absolute -top-3 -right-3 px-2 py-0.5 rounded-full text-xs font-semibold"
            style={{
              backgroundColor: 'var(--yoa-bright-green)',
              color: 'var(--background-dark)',
            }}
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.8, type: 'spring', stiffness: 300 }}
          >
            Key
          </motion.div>
        )}

        {/* Icon */}
        <div
          className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300"
          style={{
            backgroundColor: `${colors.primary}20`,
            border: `1px solid ${colors.primary}40`,
            boxShadow: isActive ? `0 0 20px ${colors.glow}` : 'none',
          }}
        >
          <Icon className="w-6 h-6 md:w-7 md:h-7" style={{ color: colors.primary }} />
        </div>

        {/* Stage name */}
        <h4
          className="text-lg md:text-xl font-bold text-white mb-1"
          style={{ color: isActive ? colors.primary : 'white' }}
        >
          {stage.name}
        </h4>

        {/* Framework */}
        <p className="text-xs md:text-sm font-medium mb-2" style={{ color: 'var(--yoa-accent)' }}>
          ({stage.framework})
        </p>

        {/* Description */}
        <p className="text-sm mb-4 leading-relaxed flex-grow" style={{ color: 'var(--yoa-cool-gray)' }}>
          {stage.description}
        </p>

        {/* Outcome - pushed to bottom */}
        <div className="flex items-center gap-2 pt-3 border-t border-white/10 mt-auto">
          <CheckCircle2
            className="w-4 h-4 flex-shrink-0"
            style={{ color: 'var(--yoa-bright-green)' }}
          />
          <span className="text-sm font-medium text-white">{stage.outcome}</span>
        </div>

        {/* Active indicator glow */}
        {isActive && (
          <motion.div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              background: `radial-gradient(circle at center, ${colors.glow}, transparent 70%)`,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </GlassCard>
    </motion.div>
  )
}

// Connector component for desktop
function TimelineConnector({ isActive, index }: { isActive: boolean; index: number }) {
  const colors = stageColors[index]

  return (
    <div className="hidden lg:flex items-center justify-center w-8 flex-shrink-0">
      <motion.div
        className="relative flex items-center"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
      >
        <div
          className="w-6 h-0.5"
          style={{
            background: isActive
              ? `linear-gradient(90deg, ${colors.primary}, ${stageColors[index + 1]?.primary || colors.primary})`
              : 'rgba(255, 255, 255, 0.2)',
            boxShadow: isActive ? `0 0 10px ${colors.glow}` : 'none',
          }}
        />
        <ChevronRight
          className="w-4 h-4 -ml-1"
          style={{
            color: isActive ? colors.primary : 'rgba(255, 255, 255, 0.3)',
          }}
        />
      </motion.div>
    </div>
  )
}

// Mobile vertical connector
function VerticalConnector({ index }: { index: number }) {
  const colors = stageColors[index]

  return (
    <div className="lg:hidden flex justify-center py-2">
      <motion.div
        className="flex flex-col items-center gap-1"
        initial={{ opacity: 0, height: 0 }}
        whileInView={{ opacity: 1, height: 'auto' }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.3 }}
      >
        <div
          className="w-0.5 h-4"
          style={{
            background: `linear-gradient(180deg, ${colors.primary}, ${stageColors[index + 1]?.primary || colors.primary})`,
          }}
        />
        <ChevronRight className="w-4 h-4 rotate-90" style={{ color: colors.primary }} />
        <div
          className="w-0.5 h-4"
          style={{
            background: `linear-gradient(180deg, ${stageColors[index + 1]?.primary || colors.primary}, transparent)`,
          }}
        />
      </motion.div>
    </div>
  )
}

export function MethodologyTimeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  // Scroll-based progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const progressWidth = useTransform(scrollYProgress, [0.2, 0.8], ['0%', '100%'])

  return (
    <div ref={containerRef} className="relative">
      {/* Progress bar (desktop only) */}
      <div className="hidden lg:block absolute top-0 left-0 right-0 h-1 rounded-full bg-white/10 overflow-hidden mb-8">
        <motion.div
          className="h-full rounded-full"
          style={{
            width: progressWidth,
            background:
              'linear-gradient(90deg, var(--yoa-dark-green), var(--yoa-accent), var(--yoa-bright-green))',
          }}
        />
      </div>

      {/* Desktop: Horizontal timeline */}
      <div className="hidden lg:grid lg:grid-cols-9 gap-2 items-stretch pt-8">
        {methodology.map((stage, index) => (
          <div key={stage.stage} className="contents">
            <div className="col-span-1">
              <StageCard
                stage={stage}
                index={index}
                isActive={activeIndex === index}
                onActivate={() => setActiveIndex(index)}
              />
            </div>
            {index < methodology.length - 1 && (
              <div className="col-span-1 flex items-center justify-center">
                <TimelineConnector isActive={activeIndex >= index} index={index} />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Mobile/Tablet: Vertical timeline */}
      <div className="lg:hidden space-y-0">
        {methodology.map((stage, index) => (
          <div key={stage.stage}>
            <StageCard
              stage={stage}
              index={index}
              isActive={activeIndex === index}
              onActivate={() => setActiveIndex(index)}
            />
            {index < methodology.length - 1 && <VerticalConnector index={index} />}
          </div>
        ))}
      </div>

      {/* Active stage detail panel (optional enhancement) */}
      <motion.div
        className="mt-8 md:mt-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <GlassCard padding="lg" className="text-center border-[var(--yoa-bright-green)]/20">
          <div className="flex items-center justify-center gap-2 mb-2">
            {(() => {
              const ActiveIcon = stageIcons[methodology[activeIndex].name] || Search
              return (
                <ActiveIcon
                  className="w-5 h-5"
                  style={{ color: stageColors[activeIndex].primary }}
                />
              )
            })()}
            <h4 className="text-lg font-semibold text-white">
              Stage {methodology[activeIndex].stage}: {methodology[activeIndex].name}
            </h4>
          </div>
          <p className="text-sm max-w-2xl mx-auto" style={{ color: 'var(--yoa-cool-gray)' }}>
            {methodology[activeIndex].frameworkFull}
          </p>
        </GlassCard>
      </motion.div>
    </div>
  )
}

export default MethodologyTimeline
