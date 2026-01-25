import { motion } from 'framer-motion'
import { Section, SectionHeading, StatCard } from '@/components/shared'
import { AdoptionSpeedChart } from './AdoptionSpeedChart'
import { TrendingUp, BarChart3, Users, Zap } from 'lucide-react'

// Stats data with icons for visual enhancement
const promiseStats = [
  {
    value: '4.8x',
    label: 'Productivity Growth',
    description: 'Industries with AI adoption vs global average',
    source: 'BCG/McKinsey',
    year: 2025,
    icon: TrendingUp,
  },
  {
    value: '3x',
    label: 'Revenue Growth',
    description: 'High AI exposure sectors revenue per employee',
    source: 'Accenture',
    year: 2025,
    icon: BarChart3,
  },
  {
    value: '72%',
    label: 'Increased Productivity',
    description: 'Companies adopting AI report productivity gains',
    source: 'McKinsey',
    year: 2024,
    icon: Users,
  },
  {
    value: '50%',
    label: 'Industry Transformation',
    description: 'Of industries will be transformed by AI',
    source: 'WEF',
    year: 2025,
    icon: Zap,
  },
]

interface PromiseSectionProps {
  className?: string
}

export function PromiseSection({ className = '' }: PromiseSectionProps) {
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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1] as const,
      },
    },
  }

  return (
    <Section id="promise" tag="The Opportunity" className={className} data-testid="promise-section">
      {/* Section Header */}
      <SectionHeading subtitle="These aren't just numbers — they're the competitive advantage early adopters are building right now.">
        The potential is real. <span className="text-gradient">The gains are massive.</span>
      </SectionHeading>

      {/* Stats Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
      >
        {promiseStats.map((stat, index) => (
          <motion.div key={stat.label} variants={itemVariants}>
            <StatCard
              value={stat.value}
              label={stat.label}
              description={stat.description}
              source={stat.source}
              year={stat.year}
              delay={index * 100}
              data-testid={`promise-stat-${index}`}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Key Message */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div
          className="inline-flex items-center gap-3 px-6 py-3 rounded-full border"
          style={{
            backgroundColor: 'rgba(132,189,0,0.05)',
            borderColor: 'rgba(132,189,0,0.2)',
          }}
        >
          <motion.div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: 'var(--yoa-bright-green)' }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [1, 0.7, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <span className="text-white font-medium">
            AI is moving faster than any technology wave in history
          </span>
        </div>
      </motion.div>

      {/* Adoption Speed Chart */}
      <motion.div
        className="rounded-2xl p-6 md:p-10 border"
        style={{
          background:
            'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
          borderColor: 'var(--glass-border)',
        }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8 }}
      >
        <AdoptionSpeedChart />
      </motion.div>

      {/* Bottom CTA / Transition */}
      <motion.div
        className="text-center mt-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--yoa-cool-gray)' }}>
          But here's the catch: these gains don't come automatically.{' '}
          <span className="text-white font-medium">
            Most companies are failing to capture them.
          </span>
        </p>
        <motion.div
          className="mt-8 flex justify-center"
          animate={{
            y: [0, 6, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div
            className="w-px h-12"
            style={{
              background: 'linear-gradient(to bottom, var(--yoa-bright-green), transparent)',
            }}
          />
        </motion.div>
      </motion.div>
    </Section>
  )
}

export default PromiseSection
