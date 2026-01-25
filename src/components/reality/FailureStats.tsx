import { motion } from 'framer-motion'
import { AlertCircle, TrendingDown, Users, DollarSign } from 'lucide-react'
import { GlassCard } from '@/components/shared'

interface FailureStat {
  value: string
  label: string
  description: string
  source: string
  icon: React.ReactNode
  color: string
}

const statIcons: Record<string, React.ReactNode> = {
  'Failure Rate': <AlertCircle className="w-6 h-6" />,
  Abandonment: <TrendingDown className="w-6 h-6" />,
  'Generating Value': <Users className="w-6 h-6" />,
  'Lost Annually': <DollarSign className="w-6 h-6" />,
}

const statColors: Record<string, string> = {
  'Failure Rate': 'var(--yoa-cool-gray)',
  Abandonment: 'var(--yoa-accent)',
  'Generating Value': 'var(--yoa-bright-green)',
  'Lost Annually': 'var(--yoa-dark-green)',
}

interface FailureStatsProps {
  className?: string
}

export function FailureStats({ className = '' }: FailureStatsProps) {
  const stats: FailureStat[] = [
    {
      value: '70-85%',
      label: 'AI initiatives fail',
      description: 'Most AI projects never deliver on their promises',
      source: 'S&P Global/Gartner',
      icon: statIcons['Failure Rate'],
      color: statColors['Failure Rate'],
    },
    {
      value: '42%',
      label: 'Abandonment rate',
      description: 'Up from 17% - companies giving up on AI',
      source: 'S&P Global',
      icon: statIcons['Abandonment'],
      color: statColors['Abandonment'],
    },
    {
      value: 'Only 5%',
      label: 'Companies generating value at scale',
      description: 'The rest are stuck in pilot purgatory',
      source: 'BCG',
      icon: statIcons['Generating Value'],
      color: statColors['Generating Value'],
    },
    {
      value: '$2.3 trillion',
      label: 'Global lost value annually',
      description: 'The cost of failed AI transformations worldwide',
      source: 'Gartner',
      icon: statIcons['Lost Annually'],
      color: statColors['Lost Annually'],
    },
  ]

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 ${className}`}>
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <GlassCard className="h-full flex flex-col" padding="md" glowColor="accent">
            {/* Icon */}
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
              style={{
                backgroundColor: `${stat.color}20`,
                color: stat.color,
              }}
            >
              {stat.icon}
            </div>

            {/* Value */}
            <div className="text-3xl md:text-4xl font-bold mb-2" style={{ color: stat.color }}>
              {stat.value}
            </div>

            {/* Label */}
            <h3 className="text-base font-semibold text-white mb-2">{stat.label}</h3>

            {/* Description */}
            <p className="text-sm mb-4 flex-grow" style={{ color: 'var(--yoa-cool-gray)' }}>
              {stat.description}
            </p>

            {/* Source Citation */}
            <div
              className="pt-3 mt-auto border-t text-xs flex items-center gap-1"
              style={{
                borderColor: 'rgba(255, 255, 255, 0.1)',
                color: 'var(--yoa-cool-gray)',
              }}
            >
              <span className="opacity-70">Source:</span>
              <span className="font-medium">{stat.source}</span>
            </div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  )
}

export default FailureStats
