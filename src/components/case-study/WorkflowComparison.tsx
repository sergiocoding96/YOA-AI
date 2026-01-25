import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GlassCard } from '@/components/shared'
import {
  Briefcase,
  CreditCard,
  FileSearch,
  Car,
  HeartPulse,
  Clock,
  ArrowRight,
  TrendingDown,
  Zap,
  DollarSign,
  TrendingUp,
} from 'lucide-react'

interface WorkflowComparisonData {
  id: string
  title: string
  shortTitle: string
  icon: React.ReactNode
  currentSteps: string[]
  optimizedSteps: string[]
  metrics: {
    timeSaved: string
    stepsReduced: string
    queriesReduced?: string
  }
  // Merged from WorkflowBenefits
  pain: string
  solution: string
  benefit: string
  // Annual impact metrics
  annualMetrics?: {
    hoursSaved: string
    valueSaved: string
  }
}

const workflowData: WorkflowComparisonData[] = [
  {
    id: 'broker-value',
    title: 'Broker Value Proposition',
    shortTitle: 'Broker Value',
    icon: <Briefcase className="w-5 h-5" />,
    currentSteps: [
      'Client approaches YOA with insurance needs',
      'YOA assesses risk profile and requirements',
      'YOA manually sources quotes from multiple underwriters',
      'YOA compares options across different insurers',
      'YOA presents options with recommendations',
      'Client selects preferred option',
    ],
    optimizedSteps: [
      'Client approaches YOA with insurance needs',
      'YOA assesses risk profile and requirements',
      'AI instantly compares coverage across all underwriters',
      'YOA presents AI-optimized recommendations',
      'Client selects preferred option',
    ],
    metrics: {
      timeSaved: '60%',
      stepsReduced: '6 → 5',
    },
    pain: 'Manual comparison of policy options across insurers',
    solution: 'Instant coverage comparisons & policy wording analysis',
    benefit: 'Faster client recommendations, better coverage matching',
    annualMetrics: {
      hoursSaved: '170 hrs',
      valueSaved: '₦850,000',
    },
  },
  {
    id: 'premium-payment',
    title: 'Premium Payment & Policy',
    shortTitle: 'Payment',
    icon: <CreditCard className="w-5 h-5" />,
    currentSteps: [
      'Client makes premium payment to YOA',
      'YOA receives payment, issues receipt',
      'YOA manually sends credit note to underwriter',
      'YOA tracks payment status manually',
      'Underwriter initiates policy based on credit note',
      'YOA deducts commission from premium',
      'YOA remits balance to underwriter (~30 days)',
    ],
    optimizedSteps: [
      'Client makes premium payment to YOA',
      'System auto-generates receipt and credit note',
      'AI tracks status with automated alerts',
      'Underwriter initiates policy',
      'Auto-calculated commission and remittance',
    ],
    metrics: {
      timeSaved: '50%',
      stepsReduced: '7 → 5',
    },
    pain: 'Manual tracking of payment status and policy activation',
    solution: 'Automated status tracking, payment confirmations, deadline alerts',
    benefit: 'Reduce administrative overhead, prevent missed deadlines',
    annualMetrics: {
      hoursSaved: '140 hrs',
      valueSaved: '₦700,000',
    },
  },
  {
    id: 'policy-review',
    title: 'Policy Review Process',
    shortTitle: 'Review',
    icon: <FileSearch className="w-5 h-5" />,
    currentSteps: [
      'Identify review trigger (annual or business change)',
      'Manually assess current assets and operations',
      'Compare coverage against actual risk',
      'Identify coverage gaps through manual analysis',
      'Recommend adjustments',
      'Re-negotiate with underwriter if needed',
      'Issue endorsed policy',
    ],
    optimizedSteps: [
      'AI auto-triggers review reminders',
      'AI analyzes coverage gaps automatically',
      'System generates recommendations',
      'YOA reviews and negotiates',
      'Issue endorsed policy',
    ],
    metrics: {
      timeSaved: '60%',
      stepsReduced: '7 → 5',
    },
    pain: 'Missing annual reviews, coverage gaps go unnoticed',
    solution: 'Automated review reminders & coverage gap analysis',
    benefit: 'Proactive client service, reduced under-insurance risk',
    annualMetrics: {
      hoursSaved: '170 hrs',
      valueSaved: '₦850,000',
    },
  },
  {
    id: 'claims-motor-property',
    title: 'Claims Process (Motor/Property)',
    shortTitle: 'Claims',
    icon: <Car className="w-5 h-5" />,
    currentSteps: [
      'Client notifies YOA of incident',
      'YOA sends claim form to client',
      'Client completes form with details',
      'Client provides supporting documents',
      'YOA presents claim to underwriter',
      'Underwriter reviews claim',
      'Underwriter appoints Loss Adjuster',
      'Loss Adjuster inspects damage',
      'Manual negotiation: Adjuster vs client estimate',
      'YOA advocates for client (15-20 min per query)',
      'Agreement reached on amount',
      'Underwriter issues Discharge Voucher',
      'Client completes bank details form',
      'Underwriter processes payment',
      'Claim closed',
    ],
    optimizedSteps: [
      'Client notifies YOA of incident',
      'AI generates pre-filled claim form',
      'AI provides document checklist',
      'YOA presents claim with AI coverage verification',
      'Loss Adjuster inspects damage',
      'AI-powered negotiation support (3-5 min)',
      'Agreement reached with AI precedent lookup',
      'Automated payment processing',
      'Claim closed',
    ],
    metrics: {
      timeSaved: '75%',
      stepsReduced: '15 → 9',
      queriesReduced: '80%',
    },
    pain: '15-20 min per coverage query, Loss Adjusters reduce claims',
    solution: 'Coverage verification, documentation checklist, negotiation support with precedent lookup',
    benefit: 'Stronger client advocacy, faster settlements',
    annualMetrics: {
      hoursSaved: '425 hrs',
      valueSaved: '₦2.1M',
    },
  },
  {
    id: 'health-claims',
    title: 'Health Insurance Claims',
    shortTitle: 'Health',
    icon: <HeartPulse className="w-5 h-5" />,
    currentSteps: [
      'Client receives medical treatment',
      'Client pays upfront (if required)',
      'Client collects receipts',
      'Client submits claim + receipts',
      'YOA presents to underwriter/HMO',
      'Underwriter manually checks against policy limits',
      'Underwriter pays up to limit',
      'Client bears excess',
    ],
    optimizedSteps: [
      'Client receives medical treatment',
      'AI instantly looks up policy limits',
      'Client submits claim via simplified form',
      'Auto-verification against limits',
      'Fast-tracked payment processing',
      'Client informed of coverage instantly',
    ],
    metrics: {
      timeSaved: '60%',
      stepsReduced: '8 → 6',
    },
    pain: "Staff don't know policy limits instantly",
    solution: 'Instant policy limit lookup & document checklist',
    benefit: 'Faster claims, better guidance on out-of-pocket costs',
    annualMetrics: {
      hoursSaved: '170 hrs',
      valueSaved: '₦850,000',
    },
  },
]

export function WorkflowComparison() {
  const [selectedWorkflow, setSelectedWorkflow] = useState('claims-motor-property')

  const currentWorkflow = workflowData.find((w) => w.id === selectedWorkflow) || workflowData[3]

  return (
    <div className="mb-12">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
          Current vs Optimized Workflows
        </h2>
        <p className="text-sm md:text-base" style={{ color: 'var(--yoa-cool-gray)' }}>
          See how AI transforms each workflow — click to compare
        </p>
      </motion.div>

      {/* Workflow Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-wrap justify-center gap-2 mb-8"
      >
        {workflowData.map((workflow) => (
          <button
            key={workflow.id}
            onClick={() => setSelectedWorkflow(workflow.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              selectedWorkflow === workflow.id
                ? 'scale-105'
                : 'hover:scale-102'
            }`}
            style={{
              backgroundColor:
                selectedWorkflow === workflow.id
                  ? 'rgba(132, 189, 0, 0.2)'
                  : 'rgba(255, 255, 255, 0.05)',
              border: `1px solid ${
                selectedWorkflow === workflow.id
                  ? 'var(--yoa-bright-green)'
                  : 'rgba(255, 255, 255, 0.1)'
              }`,
              color:
                selectedWorkflow === workflow.id
                  ? 'var(--yoa-bright-green)'
                  : 'var(--yoa-cool-gray)',
            }}
          >
            {workflow.icon}
            <span className="hidden sm:inline">{workflow.shortTitle}</span>
          </button>
        ))}
      </motion.div>

      {/* Comparison Panels */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedWorkflow}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          <GlassCard padding="lg" className="mb-6">
            {/* Workflow Title */}
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-white flex items-center justify-center gap-2">
                {currentWorkflow.icon}
                {currentWorkflow.title}
              </h3>
            </div>

            {/* Side-by-side Comparison */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Current Workflow */}
              <div
                className="p-4 rounded-xl"
                style={{
                  backgroundColor: 'rgba(239, 68, 68, 0.08)',
                  border: '1px solid rgba(239, 68, 68, 0.2)',
                }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5" style={{ color: '#ef4444' }} />
                  <h4 className="font-semibold" style={{ color: '#ef4444' }}>
                    Current Process
                  </h4>
                  <span
                    className="ml-auto text-xs px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: 'rgba(239, 68, 68, 0.2)',
                      color: '#ef4444',
                    }}
                  >
                    {currentWorkflow.currentSteps.length} steps
                  </span>
                </div>
                <ol className="space-y-2">
                  {currentWorkflow.currentSteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <span
                        className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                        style={{
                          backgroundColor: 'rgba(239, 68, 68, 0.2)',
                          color: '#ef4444',
                        }}
                      >
                        {idx + 1}
                      </span>
                      <span style={{ color: 'var(--yoa-cool-gray)' }}>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Arrow Divider (desktop only) */}
              <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: 'var(--background-dark)',
                    border: '2px solid var(--yoa-bright-green)',
                  }}
                >
                  <ArrowRight className="w-5 h-5" style={{ color: 'var(--yoa-bright-green)' }} />
                </div>
              </div>

              {/* Optimized Workflow */}
              <div
                className="p-4 rounded-xl"
                style={{
                  backgroundColor: 'rgba(132, 189, 0, 0.08)',
                  border: '1px solid rgba(132, 189, 0, 0.2)',
                }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-5 h-5" style={{ color: 'var(--yoa-bright-green)' }} />
                  <h4 className="font-semibold" style={{ color: 'var(--yoa-bright-green)' }}>
                    Optimized with AI
                  </h4>
                  <span
                    className="ml-auto text-xs px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: 'rgba(132, 189, 0, 0.2)',
                      color: 'var(--yoa-bright-green)',
                    }}
                  >
                    {currentWorkflow.optimizedSteps.length} steps
                  </span>
                </div>
                <ol className="space-y-2">
                  {currentWorkflow.optimizedSteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <span
                        className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                        style={{
                          backgroundColor: 'rgba(132, 189, 0, 0.2)',
                          color: 'var(--yoa-bright-green)',
                        }}
                      >
                        {idx + 1}
                      </span>
                      <span className="text-white">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </GlassCard>

          {/* Efficiency Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <GlassCard padding="md" className="text-center">
              <Clock className="w-6 h-6 mx-auto mb-2" style={{ color: 'var(--yoa-bright-green)' }} />
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                {currentWorkflow.metrics.timeSaved}
              </div>
              <div className="text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
                Time Saved
              </div>
            </GlassCard>

            <GlassCard padding="md" className="text-center">
              <TrendingDown className="w-6 h-6 mx-auto mb-2" style={{ color: 'var(--yoa-accent)' }} />
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                {currentWorkflow.metrics.stepsReduced}
              </div>
              <div className="text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
                Steps Reduced
              </div>
            </GlassCard>

            {currentWorkflow.metrics.queriesReduced && (
              <GlassCard padding="md" className="text-center col-span-2 md:col-span-1">
                <Zap className="w-6 h-6 mx-auto mb-2" style={{ color: 'var(--yoa-bright-green)' }} />
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                  {currentWorkflow.metrics.queriesReduced}
                </div>
                <div className="text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
                  Faster Queries
                </div>
              </GlassCard>
            )}
          </div>

          {/* Annual Impact */}
          {currentWorkflow.annualMetrics && (
            <div className="mt-6">
              <div className="text-center mb-4">
                <span
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: 'rgba(132, 189, 0, 0.1)',
                    border: '1px solid rgba(132, 189, 0, 0.3)',
                    color: 'var(--yoa-bright-green)',
                  }}
                >
                  <TrendingUp className="w-3 h-3" />
                  Annual Impact
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <GlassCard padding="md" className="text-center">
                  <Clock className="w-6 h-6 mx-auto mb-2" style={{ color: 'var(--yoa-accent)' }} />
                  <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                    {currentWorkflow.annualMetrics.hoursSaved}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
                    Hours Saved/Year
                  </div>
                </GlassCard>

                <GlassCard padding="md" className="text-center">
                  <DollarSign className="w-6 h-6 mx-auto mb-2" style={{ color: 'var(--yoa-bright-green)' }} />
                  <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                    {currentWorkflow.annualMetrics.valueSaved}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
                    Annual Value
                  </div>
                </GlassCard>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default WorkflowComparison
