import { motion } from 'framer-motion'
import { AlertTriangle, ArrowRight } from 'lucide-react'
import { Section, SectionHeading } from '@/components/shared'
import { FailureStats } from './FailureStats'
import { WideningGapChart } from './WideningGapChart'

interface RealitySectionProps {
  className?: string
}

export function RealitySection({ className = '' }: RealitySectionProps) {
  return (
    <Section id="reality" tag="The Reality" tagColor="gray" className={className}>
      {/* Headline */}
      <SectionHeading centered={true}>
        But here's what the headlines <span className="text-gradient">don't tell you...</span>
      </SectionHeading>

      {/* Failure Stats Grid */}
      <div className="mt-12">
        <FailureStats />
      </div>

      {/* Widening Gap Chart */}
      <div className="mt-16 max-w-3xl mx-auto">
        <WideningGapChart />
      </div>

      {/* Pull Quote */}
      <motion.div
        className="mt-16 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <blockquote
          className="relative text-center px-8 py-10 rounded-2xl"
          style={{
            background:
              'linear-gradient(135deg, rgba(162, 170, 173, 0.1) 0%, rgba(0, 123, 95, 0.05) 100%)',
            border: '1px solid rgba(162, 170, 173, 0.2)',
          }}
        >
          {/* Decorative quotes */}
          <div
            className="absolute top-4 left-6 text-6xl font-serif opacity-20"
            style={{ color: 'var(--yoa-cool-gray)' }}
          >
            "
          </div>

          <p
            className="text-xl md:text-2xl lg:text-3xl font-medium leading-relaxed relative z-10"
            style={{ color: 'var(--yoa-cool-gray)' }}
          >
            The gap between AI leaders and laggards grows{' '}
            <span className="font-bold" style={{ color: 'var(--yoa-bright-green)' }}>
              40% every year
            </span>
            . <span className="text-white">Which side will you be on?</span>
          </p>

          <div
            className="absolute bottom-4 right-6 text-6xl font-serif opacity-20"
            style={{ color: 'var(--yoa-cool-gray)' }}
          >
            "
          </div>
        </blockquote>
      </motion.div>

      {/* Key Insight */}
      <motion.div
        className="mt-12 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <div
          className="inline-flex items-center gap-3 px-6 py-4 rounded-xl"
          style={{
            background: 'rgba(162, 170, 173, 0.1)',
            border: '1px solid rgba(162, 170, 173, 0.15)',
          }}
        >
          <AlertTriangle className="w-5 h-5" style={{ color: 'var(--yoa-accent)' }} />
          <span style={{ color: 'var(--yoa-cool-gray)' }}>
            Most companies fail at AI not because of technology
          </span>
          <ArrowRight className="w-4 h-4" style={{ color: 'var(--yoa-cool-gray)' }} />
          <span className="font-semibold" style={{ color: 'var(--yoa-bright-green)' }}>
            It's the human factors
          </span>
        </div>
      </motion.div>

      {/* Transition hint */}
      <motion.p
        className="text-center mt-8 text-sm"
        style={{ color: 'var(--yoa-cool-gray)', opacity: 0.7 }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.7 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.7 }}
      >
        So what makes the 5% different?
      </motion.p>
    </Section>
  )
}

export default RealitySection
