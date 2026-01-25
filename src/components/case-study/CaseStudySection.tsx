import { motion } from 'framer-motion'
import { Section, SectionHeading, GlassCard } from '@/components/shared'
import { yoaProfile } from '@/data/workflows'
import { WorkflowAccordion } from './WorkflowAccordion'
import { SystemCapabilities } from './SystemCapabilities'
import { RealWorldExample } from './RealWorldExample'
import { FileText, Building2, Users, Clock, DollarSign } from 'lucide-react'

export function CaseStudySection() {
  return (
    <Section id="case-study" tag="Case Study">
      {/* Section Intro */}
      <SectionHeading subtitle="Workflow optimization designed for maximum quality and efficiency">
        YOA Insurance Brokers
      </SectionHeading>

      {/* YOA Profile Card */}
      <motion.div
        className="max-w-2xl mx-auto mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <GlassCard padding="lg" className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: 'rgba(132,189,0,0.15)' }}
            >
              <Building2 className="w-6 h-6" style={{ color: 'var(--yoa-bright-green)' }} />
            </div>
          </div>

          <h3 className="text-2xl font-bold text-white mb-2">{yoaProfile.company}</h3>

          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{
              backgroundColor: 'rgba(132,189,0,0.1)',
              border: '1px solid rgba(132,189,0,0.2)',
            }}
          >
            <FileText className="w-4 h-4" style={{ color: 'var(--yoa-bright-green)' }} />
            <span className="text-sm font-medium" style={{ color: 'var(--yoa-bright-green)' }}>
              Demo Workflow Mapping & Solution
            </span>
          </div>

          {/* Quick Stats Row */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Clock className="w-4 h-4" style={{ color: 'var(--yoa-bright-green)' }} />
                <span className="text-2xl font-bold" style={{ color: 'var(--yoa-bright-green)' }}>
                  1,415
                </span>
              </div>
              <div className="text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
                Hours Saved/Year
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold mb-1" style={{ color: 'var(--yoa-bright-green)' }}>
                5
              </div>
              <div className="text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
                Workflows Mapped
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <DollarSign className="w-4 h-4" style={{ color: 'var(--yoa-bright-green)' }} />
                <span className="text-2xl font-bold" style={{ color: 'var(--yoa-bright-green)' }}>
                  ₦7M+
                </span>
              </div>
              <div className="text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
                Annual Value
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Problem / Process / Solution Summary */}
      <motion.div
        className="grid md:grid-cols-3 gap-6 mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <SummaryCard
          title="The Problem"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          }
          color="red"
          items={[
            '35% of staff time spent searching for information',
            'Senior staff interrupted 10-15 times daily',
            'Knowledge trapped in experienced staff heads',
          ]}
        />

        <SummaryCard
          title="Our Process"
          icon={<Users className="w-5 h-5" />}
          color="accent"
          items={[
            'Staff interviews conducted',
            '5 core workflows mapped',
            'Knowledge bottlenecks identified',
          ]}
        />

        <SummaryCard
          title="The Solution"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          }
          color="green"
          items={[
            'Streamlined workflows with fewer steps',
            'AI-powered coverage verification & documentation',
            'Faster processing with automated alerts',
          ]}
        />
      </motion.div>

      {/* Workflow Accordion - Detailed Process View */}
      <motion.div
        className="mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <h3 className="text-xl font-semibold text-white mb-2" style={{ textAlign: 'center' }}>
          Detailed Process View
        </h3>
        <p className="text-center mb-8" style={{ color: 'var(--yoa-cool-gray)' }}>
          Click on any workflow to explore its steps, bottlenecks, and AI solutions.
        </p>
        <WorkflowAccordion />
      </motion.div>

      {/* System Capabilities */}
      <SystemCapabilities />

      {/* Real World Example */}
      <RealWorldExample />
    </Section>
  )
}

// Summary Card Component
interface SummaryCardProps {
  title: string
  icon: React.ReactNode
  color: 'red' | 'accent' | 'green'
  items: string[]
}

function SummaryCard({ title, icon, color, items }: SummaryCardProps) {
  const colorStyles = {
    red: {
      iconBg: 'rgba(239,68,68,0.15)',
      iconColor: '#ef4444',
      borderColor: 'rgba(239,68,68,0.3)',
    },
    accent: {
      iconBg: 'rgba(0,168,107,0.15)',
      iconColor: 'var(--yoa-accent)',
      borderColor: 'rgba(0,168,107,0.3)',
    },
    green: {
      iconBg: 'rgba(132,189,0,0.15)',
      iconColor: 'var(--yoa-bright-green)',
      borderColor: 'rgba(132,189,0,0.3)',
    },
  }

  const styles = colorStyles[color]

  return (
    <GlassCard padding="md" className="h-full">
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{
            backgroundColor: styles.iconBg,
            color: styles.iconColor,
          }}
        >
          {icon}
        </div>
        <h4 className="text-lg font-semibold text-white">{title}</h4>
      </div>

      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
              style={{ backgroundColor: styles.iconColor }}
            />
            <span style={{ color: 'var(--yoa-cool-gray)' }}>{item}</span>
          </li>
        ))}
      </ul>
    </GlassCard>
  )
}

export default CaseStudySection
