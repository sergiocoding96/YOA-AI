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
  AlertTriangle,
  DollarSign,
  Lightbulb,
} from 'lucide-react'

interface WorkflowData {
  id: string
  title: string
  shortTitle: string
  icon: React.ReactNode
  summary: string
  knowledgeBottleneck: string
  aiSolution: string
  annualMetrics: {
    hoursSaved: string
    valueSaved: string
  }
}

const workflowData: WorkflowData[] = [
  {
    id: 'broker-value',
    title: 'Broker Value Proposition',
    shortTitle: 'Broker Value',
    icon: <Briefcase className="w-5 h-5" />,
    summary: 'YOA acts as intermediary between clients and underwriters, providing range of options, better rates, client advocacy during claims, and coverage adequacy through business review.',
    knowledgeBottleneck: 'Brokers need deep product knowledge across multiple insurers to provide best advice.',
    aiSolution: 'Instant access to coverage comparisons, policy wordings, and recommendation engine.',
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
    summary: 'Client makes premium payment to YOA, who issues receipt, sends credit note to underwriter, tracks payment status, deducts commission, and remits balance within 30 days.',
    knowledgeBottleneck: 'Manual tracking of payment status and policy activation across multiple underwriters.',
    aiSolution: 'Automated status tracking, payment confirmations, deadline alerts, and commission calculations.',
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
    summary: 'Triggered by annual review or business changes. YOA assesses assets, compares coverage against risk, identifies gaps, recommends adjustments, and negotiates with underwriter.',
    knowledgeBottleneck: 'Missing annual reviews and coverage gaps go unnoticed without proactive monitoring.',
    aiSolution: 'Automated review reminders, coverage gap analysis, and recommendation generation.',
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
    summary: 'Full claims lifecycle from incident notification through form completion, document collection, underwriter presentation, loss adjuster inspection, negotiation, and payment processing.',
    knowledgeBottleneck: '15-20 min per coverage query. Loss Adjusters work for underwriter to reduce claims — YOA must advocate for client.',
    aiSolution: 'Instant coverage verification, documentation checklist, negotiation support with precedent lookup for stronger client advocacy.',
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
    summary: 'Client receives treatment, pays upfront if required, collects receipts, submits claim. YOA presents to underwriter/HMO who checks policy limits and pays accordingly.',
    knowledgeBottleneck: "Staff don't know policy limits instantly — delays in guiding clients on out-of-pocket costs.",
    aiSolution: 'Instant policy limit lookup, document checklist, and coverage verification.',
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
          YOA Workflow Analysis
        </h2>
        <p className="text-sm md:text-base" style={{ color: 'var(--yoa-cool-gray)' }}>
          Click on each workflow to see the knowledge bottleneck and AI solution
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

      {/* Workflow Details */}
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

            {/* Summary */}
            <div className="mb-6">
              <p className="text-center" style={{ color: 'var(--yoa-cool-gray)' }}>
                {currentWorkflow.summary}
              </p>
            </div>

            {/* Knowledge Bottleneck & AI Solution */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Knowledge Bottleneck */}
              <div
                className="p-4 rounded-xl"
                style={{
                  backgroundColor: 'rgba(239, 68, 68, 0.08)',
                  border: '1px solid rgba(239, 68, 68, 0.2)',
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-5 h-5" style={{ color: '#ef4444' }} />
                  <h4 className="font-semibold" style={{ color: '#ef4444' }}>
                    Knowledge Bottleneck
                  </h4>
                </div>
                <p className="text-sm" style={{ color: 'var(--yoa-cool-gray)' }}>
                  {currentWorkflow.knowledgeBottleneck}
                </p>
              </div>

              {/* AI Solution */}
              <div
                className="p-4 rounded-xl"
                style={{
                  backgroundColor: 'rgba(132, 189, 0, 0.08)',
                  border: '1px solid rgba(132, 189, 0, 0.2)',
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-5 h-5" style={{ color: 'var(--yoa-bright-green)' }} />
                  <h4 className="font-semibold" style={{ color: 'var(--yoa-bright-green)' }}>
                    AI Solution
                  </h4>
                </div>
                <p className="text-sm text-white">
                  {currentWorkflow.aiSolution}
                </p>
              </div>
            </div>
          </GlassCard>

          {/* Annual Savings Only */}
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
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default WorkflowComparison
