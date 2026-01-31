import { motion } from 'framer-motion'
import { AlertTriangle } from 'lucide-react'
import { Section, SectionHeading } from '@/components/shared'
import { LiveCostCounter } from './LiveCostCounter'
import { AnnualLossBreakdown } from './AnnualLossBreakdown'

interface CostSectionProps {
  className?: string
}

export function CostSection({ className = '' }: CostSectionProps) {
  return (
    <Section id="cost" tag="The Hidden Cost" tagColor="accent" className={className}>
      {/* Headline */}
      <SectionHeading centered={true}>
        YOA is leaving over <span className="text-gradient">₦28.8 million</span> on the table every
        year
      </SectionHeading>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mt-12">
        {/* Left: Live Counter */}
        <div className="order-1">
          <LiveCostCounter />
        </div>

        {/* Right: Breakdown Chart */}
        <div className="order-2">
          <AnnualLossBreakdown />
        </div>
      </div>

      {/* Quote Block */}
      <motion.div
        className="mt-16 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <blockquote
          className="relative text-center px-6 py-8 rounded-2xl"
          style={{
            background:
              'linear-gradient(135deg, rgba(0, 123, 95, 0.1) 0%, rgba(132, 189, 0, 0.05) 100%)',
            border: '1px solid rgba(0, 168, 107, 0.2)',
          }}
        >
          {/* Quote Icon */}
          <div
            className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: 'var(--yoa-accent)' }}
          >
            <AlertTriangle className="w-4 h-4 text-white" />
          </div>

          <p
            className="text-lg md:text-xl lg:text-2xl font-medium italic leading-relaxed"
            style={{ color: 'var(--yoa-cool-gray)' }}
          >
            "This is not a criticism. These inefficiencies are{' '}
            <span className="text-white font-semibold">invisible to most companies</span>.{' '}
            <span className="font-semibold" style={{ color: 'var(--yoa-bright-green)' }}>
              Until now.
            </span>
            "
          </p>
        </blockquote>
      </motion.div>

      {/* Urgency Indicator */}
      <motion.div
        className="mt-12 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <p className="text-sm uppercase tracking-wider" style={{ color: 'var(--yoa-cool-gray)' }}>
          Every minute of inaction costs{' '}
          <span className="font-semibold" style={{ color: 'var(--yoa-bright-green)' }}>
            ₦240
          </span>
        </p>
      </motion.div>
    </Section>
  )
}

export default CostSection
