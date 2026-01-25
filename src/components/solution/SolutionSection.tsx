import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Section, SectionHeading, GlassCard, AnimatedCounter } from '@/components/shared'
import { MethodologyTimeline } from './MethodologyTimeline'
import { FrameworkLogos } from './FrameworkLogos'
import { solutionContent } from '@/data/content'
import { successStats } from '@/data/statistics'

// Key stat component with large animated number
function KeyStatHighlight() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  const keyStat = successStats.find((s) => s.value === '7x')

  return (
    <motion.div
      ref={ref}
      className="relative mb-12 md:mb-16"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      <GlassCard
        padding="lg"
        className="text-center border-[var(--yoa-bright-green)]/30 overflow-hidden"
      >
        {/* Background glow effect */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, var(--yoa-bright-green) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10">
          {/* Large animated stat */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <AnimatedCounter
              end={7}
              duration={1500}
              suffix="x"
              className="text-6xl md:text-7xl lg:text-8xl font-bold glow-number"
              style={{ color: 'var(--yoa-bright-green)' }}
            />
          </div>

          {/* Label */}
          <h3 className="text-xl md:text-2xl font-semibold text-white mb-2">
            More Likely to Succeed
          </h3>

          {/* Description */}
          <p
            className="text-base md:text-lg max-w-xl mx-auto mb-4"
            style={{ color: 'var(--yoa-cool-gray)' }}
          >
            {keyStat?.description || solutionContent.keyStat}
          </p>

          {/* Source */}
          <div className="source-citation">Source: {solutionContent.keyStatSource} 2025</div>
        </div>

        {/* Decorative sparkles */}
        <Sparkles
          className="absolute top-4 right-4 w-6 h-6 opacity-30"
          style={{ color: 'var(--yoa-bright-green)' }}
        />
        <Sparkles
          className="absolute bottom-4 left-4 w-5 h-5 opacity-20"
          style={{ color: 'var(--yoa-accent)' }}
        />
      </GlassCard>
    </motion.div>
  )
}

// Differentiator callout
function DifferentiatorCallout() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      className="mt-12 md:mt-16"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.3, duration: 0.6 }}
    >
      <GlassCard padding="lg" className="relative overflow-hidden" glowColor="accent">
        {/* Gradient background */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(135deg, var(--yoa-dark-green), var(--yoa-accent), var(--yoa-bright-green))',
          }}
        />

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-8">
          {/* Icon/visual */}
          <div
            className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, var(--yoa-dark-green), var(--yoa-accent))',
              boxShadow: '0 0 30px rgba(0, 168, 107, 0.3)',
            }}
          >
            <span className="text-2xl md:text-3xl font-bold text-white">5</span>
          </div>

          {/* Content */}
          <div className="flex-1 text-center md:text-left">
            <h4 className="text-lg md:text-xl font-bold text-white mb-2">
              {solutionContent.differentiator}
            </h4>
            <p className="text-sm md:text-base" style={{ color: 'var(--yoa-cool-gray)' }}>
              Most implementations fail after deployment because teams don't adopt the new tools. We
              build adoption into every step of the process.
            </p>
          </div>

          {/* Arrow indicator */}
          <motion.div
            className="hidden lg:flex items-center"
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowRight className="w-8 h-8" style={{ color: 'var(--yoa-bright-green)' }} />
          </motion.div>
        </div>

        {/* Bottom gradient line */}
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

export function SolutionSection() {
  return (
    <Section id="solution" tag={solutionContent.sectionTag} tagColor="green">
      {/* Headline */}
      <SectionHeading>{solutionContent.headline}</SectionHeading>

      {/* Key stat highlight */}
      <KeyStatHighlight />

      {/* Framework logos */}
      <div className="mb-12 md:mb-16">
        <FrameworkLogos />
      </div>

      {/* Our Methodology heading */}
      <motion.div
        className="text-center mb-8 md:mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-2">
          Our 5-Stage Methodology
        </h3>
        <p className="text-base max-w-2xl mx-auto" style={{ color: 'var(--yoa-cool-gray)' }}>
          A systematic approach that addresses both the technical and human sides of AI
          transformation
        </p>
      </motion.div>

      {/* Methodology timeline */}
      <MethodologyTimeline />

      {/* Differentiator callout */}
      <DifferentiatorCallout />
    </Section>
  )
}

export default SolutionSection
