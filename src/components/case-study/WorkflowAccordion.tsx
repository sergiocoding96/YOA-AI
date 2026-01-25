import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GlassCard } from '@/components/shared'
import { workflows, type Workflow } from '@/data/workflows'
import {
  ChevronDown,
  Briefcase,
  CreditCard,
  FileSearch,
  Car,
  HeartPulse,
  AlertTriangle,
  Lightbulb,
  Zap,
} from 'lucide-react'

// Icon mapping for each workflow type
const workflowIcons: Record<string, React.ReactNode> = {
  'broker-value': <Briefcase className="w-5 h-5" />,
  'premium-payment': <CreditCard className="w-5 h-5" />,
  'policy-review': <FileSearch className="w-5 h-5" />,
  'claims-motor-property': <Car className="w-5 h-5" />,
  'health-claims': <HeartPulse className="w-5 h-5" />,
}

export function WorkflowAccordion() {
  // Find the default open workflow (workflow 4: claims-motor-property)
  const defaultOpenId = workflows.find((w) => w.defaultOpen)?.id || 'claims-motor-property'
  const [openWorkflowId, setOpenWorkflowId] = useState<string | null>(defaultOpenId)

  const toggleWorkflow = (id: string) => {
    setOpenWorkflowId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      {workflows.map((workflow) => (
        <WorkflowItem
          key={workflow.id}
          workflow={workflow}
          isOpen={openWorkflowId === workflow.id}
          onToggle={() => toggleWorkflow(workflow.id)}
          icon={workflowIcons[workflow.id]}
        />
      ))}
    </div>
  )
}

interface WorkflowItemProps {
  workflow: Workflow
  isOpen: boolean
  onToggle: () => void
  icon: React.ReactNode
}

function WorkflowItem({ workflow, isOpen, onToggle, icon }: WorkflowItemProps) {
  return (
    <GlassCard
      padding="sm"
      hover={false}
      className={`overflow-hidden transition-all duration-300 ${
        isOpen ? 'ring-1 ring-[rgba(132,189,0,0.3)]' : ''
      }`}
    >
      {/* Accordion Header */}
      <button
        onClick={onToggle}
        className="w-full text-left p-4 flex items-center gap-4 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--yoa-bright-green)] focus-visible:ring-inset rounded-xl"
        aria-expanded={isOpen}
        aria-controls={`workflow-content-${workflow.id}`}
      >
        {/* Workflow Number & Icon */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center"
            style={{
              backgroundColor: isOpen ? 'rgba(132,189,0,0.2)' : 'rgba(162,170,173,0.1)',
              color: isOpen ? 'var(--yoa-bright-green)' : 'var(--yoa-cool-gray)',
              transition: 'all 0.3s ease',
            }}
          >
            {icon}
          </div>
          <span
            className="text-sm font-medium px-2 py-0.5 rounded-full"
            style={{
              backgroundColor: 'rgba(132,189,0,0.1)',
              color: 'var(--yoa-bright-green)',
            }}
          >
            {workflow.steps.length} steps
          </span>
        </div>

        {/* Title & Summary */}
        <div className="flex-1 min-w-0">
          <h4
            className="font-semibold text-white group-hover:text-[var(--yoa-bright-green)] transition-colors"
            style={{ fontSize: '1rem' }}
          >
            {workflow.title}
          </h4>
          <p className="text-sm line-clamp-1 mt-0.5" style={{ color: 'var(--yoa-cool-gray)' }}>
            {workflow.summary}
          </p>
        </div>

        {/* Chevron */}
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="flex-shrink-0"
          style={{ color: 'var(--yoa-cool-gray)' }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </button>

      {/* Accordion Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`workflow-content-${workflow.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div className="px-4 pb-4 pt-2 border-t border-white/10 mt-2">
              {/* Summary */}
              <p className="mb-6 text-sm leading-relaxed" style={{ color: 'var(--yoa-cool-gray)' }}>
                {workflow.summary}
              </p>

              {/* Key Insight (if exists) */}
              {workflow.keyInsight && (
                <div
                  className="flex items-start gap-3 p-4 rounded-lg mb-6"
                  style={{
                    backgroundColor: 'rgba(0,168,107,0.1)',
                    border: '1px solid rgba(0,168,107,0.2)',
                  }}
                >
                  <Lightbulb
                    className="w-5 h-5 flex-shrink-0 mt-0.5"
                    style={{ color: 'var(--yoa-accent)' }}
                  />
                  <div>
                    <span
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--yoa-accent)' }}
                    >
                      Key Insight
                    </span>
                    <p className="text-white text-sm mt-1">{workflow.keyInsight}</p>
                  </div>
                </div>
              )}

              {/* Knowledge Bottleneck & AI Solution Grid */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                {/* Bottleneck */}
                <div
                  className="p-4 rounded-lg"
                  style={{
                    backgroundColor: 'rgba(239,68,68,0.08)',
                    border: '1px solid rgba(239,68,68,0.15)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                    <span
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: '#ef4444' }}
                    >
                      Knowledge Bottleneck
                    </span>
                  </div>
                  <p className="text-sm text-white/90">{workflow.knowledgeBottleneck}</p>
                </div>

                {/* AI Solution */}
                <div
                  className="p-4 rounded-lg"
                  style={{
                    backgroundColor: 'rgba(132,189,0,0.08)',
                    border: '1px solid rgba(132,189,0,0.15)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-4 h-4" style={{ color: 'var(--yoa-bright-green)' }} />
                    <span
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--yoa-bright-green)' }}
                    >
                      AI Solution
                    </span>
                  </div>
                  <p className="text-sm text-white/90">{workflow.aiSolution}</p>
                </div>
              </div>

              {/* Steps Timeline */}
              <div>
                <h5
                  className="text-sm font-semibold mb-4"
                  style={{ color: 'var(--yoa-cool-gray)' }}
                >
                  Process Steps
                </h5>
                <div className="relative">
                  {/* Timeline line */}
                  <div
                    className="absolute left-4 top-0 bottom-0 w-px"
                    style={{ backgroundColor: 'rgba(132,189,0,0.2)' }}
                  />

                  <div className="space-y-3">
                    {workflow.steps.map((step, idx) => (
                      <motion.div
                        key={step.step}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="flex items-start gap-4 relative"
                      >
                        {/* Step number circle */}
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 relative z-10 text-xs font-bold"
                          style={{
                            backgroundColor: 'var(--yoa-dark-green)',
                            color: 'white',
                            border: '2px solid var(--yoa-bright-green)',
                          }}
                        >
                          {step.step}
                        </div>

                        {/* Step content */}
                        <div className="flex-1 pb-3">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-white text-sm">{step.action}</span>
                            <span
                              className="text-xs px-2 py-0.5 rounded-full"
                              style={{
                                backgroundColor: 'rgba(162,170,173,0.1)',
                                color: 'var(--yoa-cool-gray)',
                              }}
                            >
                              {step.owner}
                            </span>
                          </div>
                          {step.documents && (
                            <span
                              className="text-xs mt-1 block"
                              style={{ color: 'var(--yoa-cool-gray)' }}
                            >
                              Docs: {step.documents}
                            </span>
                          )}
                          {step.notes && (
                            <span
                              className="text-xs mt-1 block italic"
                              style={{ color: 'var(--yoa-accent)' }}
                            >
                              Note: {step.notes}
                            </span>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  )
}

export default WorkflowAccordion
