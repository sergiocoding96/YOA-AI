import { motion } from 'framer-motion'
import { GlassCard } from '@/components/shared'
import {
  Briefcase,
  CreditCard,
  FileSearch,
  Car,
  HeartPulse,
  AlertTriangle,
  Zap,
  TrendingUp,
} from 'lucide-react'

interface WorkflowBenefit {
  id: string
  title: string
  icon: React.ReactNode
  pain: string
  solution: string
  benefit: string
  metric?: string
}

const workflowBenefits: WorkflowBenefit[] = [
  {
    id: 'broker-value',
    title: 'Broker Value Proposition',
    icon: <Briefcase className="w-5 h-5" />,
    pain: 'Manual comparison of policy options across insurers',
    solution: 'Instant coverage comparisons & policy wording analysis',
    benefit: 'Faster client recommendations, better coverage matching',
  },
  {
    id: 'premium-payment',
    title: 'Premium Payment & Policy',
    icon: <CreditCard className="w-5 h-5" />,
    pain: 'Manual tracking of payment status and policy activation',
    solution: 'Automated status tracking, payment confirmations, deadline alerts',
    benefit: 'Reduce administrative overhead, prevent missed deadlines',
  },
  {
    id: 'policy-review',
    title: 'Policy Review Process',
    icon: <FileSearch className="w-5 h-5" />,
    pain: 'Missing annual reviews, coverage gaps go unnoticed',
    solution: 'Automated review reminders & coverage gap analysis',
    benefit: 'Proactive client service, reduced under-insurance risk',
  },
  {
    id: 'claims-motor',
    title: 'Claims (Motor/Property)',
    icon: <Car className="w-5 h-5" />,
    pain: '15-20 min per coverage query, Loss Adjusters reduce claims',
    solution: 'Coverage verification, documentation checklist, negotiation support with precedent lookup',
    benefit: 'Stronger client advocacy',
    metric: '75-80% faster queries',
  },
  {
    id: 'health-claims',
    title: 'Health Insurance Claims',
    icon: <HeartPulse className="w-5 h-5" />,
    pain: 'Staff don\'t know policy limits instantly',
    solution: 'Instant policy limit lookup & document checklist',
    benefit: 'Faster claims, better guidance on out-of-pocket costs',
  },
]

function WorkflowBenefitCard({ workflow, index }: { workflow: WorkflowBenefit; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <GlassCard padding="md" className="h-full">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div
            className="p-2 rounded-lg"
            style={{
              backgroundColor: 'rgba(132, 189, 0, 0.15)',
              border: '1px solid rgba(132, 189, 0, 0.2)',
            }}
          >
            <span style={{ color: 'var(--yoa-bright-green)' }}>{workflow.icon}</span>
          </div>
          <h3 className="text-sm font-bold text-white">{workflow.title}</h3>
        </div>

        {/* Pain Point */}
        <div className="mb-3">
          <div className="flex items-start gap-2">
            <AlertTriangle
              className="w-4 h-4 mt-0.5 flex-shrink-0"
              style={{ color: 'rgba(239, 68, 68, 0.8)' }}
            />
            <p className="text-xs" style={{ color: 'rgba(239, 68, 68, 0.8)' }}>
              {workflow.pain}
            </p>
          </div>
        </div>

        {/* AI Solution */}
        <div className="mb-3">
          <div className="flex items-start gap-2">
            <Zap
              className="w-4 h-4 mt-0.5 flex-shrink-0"
              style={{ color: 'var(--yoa-bright-green)' }}
            />
            <p className="text-xs" style={{ color: 'var(--yoa-bright-green)' }}>
              {workflow.solution}
            </p>
          </div>
        </div>

        {/* Benefit */}
        <div
          className="mt-auto pt-3 border-t"
          style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}
        >
          <div className="flex items-start gap-2">
            <TrendingUp
              className="w-4 h-4 mt-0.5 flex-shrink-0"
              style={{ color: 'var(--yoa-accent)' }}
            />
            <div>
              <p className="text-xs font-medium" style={{ color: 'var(--yoa-cool-gray)' }}>
                {workflow.benefit}
              </p>
              {workflow.metric && (
                <span
                  className="inline-block mt-1 px-2 py-0.5 rounded text-xs font-semibold"
                  style={{
                    backgroundColor: 'rgba(132, 189, 0, 0.15)',
                    color: 'var(--yoa-bright-green)',
                  }}
                >
                  {workflow.metric}
                </span>
              )}
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  )
}

export function WorkflowBenefits() {
  return (
    <div className="mb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h2 className="text-2xl font-bold text-white mb-2">
          How AI Transforms Each Workflow
        </h2>
        <p className="text-sm" style={{ color: 'var(--yoa-cool-gray)' }}>
          For each of YOA's core workflows, we've identified the pain points and designed targeted AI solutions.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {workflowBenefits.map((workflow, index) => (
          <WorkflowBenefitCard key={workflow.id} workflow={workflow} index={index} />
        ))}
      </div>
    </div>
  )
}

export default WorkflowBenefits
