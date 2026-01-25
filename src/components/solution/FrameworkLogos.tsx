import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Workflow, GitBranch, Target, Sparkles, TrendingUp } from 'lucide-react'

// Framework data
const frameworks = [
  {
    name: 'SIPOC',
    fullName: 'Suppliers, Inputs, Process, Outputs, Customers',
    icon: Workflow,
    color: 'var(--yoa-dark-green)',
    bgColor: 'rgba(0, 123, 95, 0.15)',
    borderColor: 'rgba(0, 123, 95, 0.3)',
  },
  {
    name: 'Lean/VSM',
    fullName: 'Value Stream Mapping',
    icon: GitBranch,
    color: 'var(--yoa-accent)',
    bgColor: 'rgba(0, 168, 107, 0.15)',
    borderColor: 'rgba(0, 168, 107, 0.3)',
  },
  {
    name: 'JTBD',
    fullName: 'Jobs to Be Done',
    icon: Target,
    color: '#4CAF50',
    bgColor: 'rgba(76, 175, 80, 0.15)',
    borderColor: 'rgba(76, 175, 80, 0.3)',
  },
  {
    name: 'ADKAR',
    fullName: 'Awareness, Desire, Knowledge, Ability, Reinforcement',
    icon: Sparkles,
    color: 'var(--yoa-bright-green)',
    bgColor: 'rgba(132, 189, 0, 0.15)',
    borderColor: 'rgba(132, 189, 0, 0.3)',
  },
  {
    name: 'Kotter',
    fullName: "Kotter's 8-Step Change Model",
    icon: TrendingUp,
    color: '#9CCC65',
    bgColor: 'rgba(156, 204, 101, 0.15)',
    borderColor: 'rgba(156, 204, 101, 0.3)',
  },
]

interface FrameworkBadgeProps {
  framework: (typeof frameworks)[0]
  index: number
}

function FrameworkBadge({ framework, index }: FrameworkBadgeProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-30px' })
  const Icon = framework.icon

  return (
    <motion.div
      ref={ref}
      className="group relative"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.1,
        duration: 0.5,
        type: 'spring',
        stiffness: 200,
      }}
    >
      {/* Badge */}
      <motion.div
        className="relative flex items-center gap-2 px-4 py-2.5 rounded-full cursor-pointer transition-all duration-300"
        style={{
          backgroundColor: framework.bgColor,
          border: `1px solid ${framework.borderColor}`,
        }}
        whileHover={{
          scale: 1.05,
          boxShadow: `0 0 20px ${framework.borderColor}`,
        }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Icon */}
        <Icon
          className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 group-hover:rotate-12"
          style={{ color: framework.color }}
        />

        {/* Name */}
        <span
          className="text-sm md:text-base font-semibold whitespace-nowrap"
          style={{ color: framework.color }}
        >
          {framework.name}
        </span>
      </motion.div>

      {/* Tooltip on hover */}
      <motion.div
        className="absolute z-10 bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-lg text-xs text-center whitespace-nowrap pointer-events-none"
        style={{
          backgroundColor: 'rgba(10, 10, 10, 0.95)',
          border: `1px solid ${framework.borderColor}`,
          color: 'var(--yoa-cool-gray)',
        }}
        initial={{ opacity: 0, y: 5 }}
        whileHover={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {framework.fullName}
        {/* Arrow */}
        <div
          className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 rotate-45"
          style={{
            backgroundColor: 'rgba(10, 10, 10, 0.95)',
            borderRight: `1px solid ${framework.borderColor}`,
            borderBottom: `1px solid ${framework.borderColor}`,
            marginTop: '-4px',
          }}
        />
      </motion.div>
    </motion.div>
  )
}

export function FrameworkLogos() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={containerRef}
      className="relative"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.5 }}
    >
      {/* Label */}
      <motion.p
        className="text-sm font-medium text-center mb-4"
        style={{ color: 'var(--yoa-cool-gray)' }}
        initial={{ opacity: 0, y: -10 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        Powered by industry-proven frameworks
      </motion.p>

      {/* Framework badges - responsive flex */}
      <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
        {frameworks.map((framework, index) => (
          <FrameworkBadge key={framework.name} framework={framework} index={index} />
        ))}
      </div>

      {/* Decorative connecting line (desktop only) */}
      <motion.div
        className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-px -z-10"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(132, 189, 0, 0.2), transparent)',
        }}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
      />
    </motion.div>
  )
}

export default FrameworkLogos
