import { motion } from 'framer-motion'
import { GlassCard, SectionHeading } from '@/components/shared'
import { systemCapabilitiesContent } from '@/data/content'
import { Shield, FileText, Target, BarChart, MessageSquare, ArrowRight } from 'lucide-react'

// Icon mapping
const iconMap: Record<string, React.ReactNode> = {
  Shield: <Shield className="w-6 h-6" />,
  FileText: <FileText className="w-6 h-6" />,
  Target: <Target className="w-6 h-6" />,
  BarChart: <BarChart className="w-6 h-6" />,
}

export function SystemCapabilities() {
  const { capabilities } = systemCapabilitiesContent

  return (
    <motion.div
      className="mb-16"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <SectionHeading subtitle="Four intelligent modules working together to support your claims team">
        {systemCapabilitiesContent.headline}
      </SectionHeading>

      {/* 2x2 Grid of Capability Cards */}
      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {capabilities.map((capability, index) => (
          <CapabilityCard key={capability.id} capability={capability} index={index} />
        ))}
      </div>
    </motion.div>
  )
}

interface CapabilityCardProps {
  capability: (typeof systemCapabilitiesContent.capabilities)[0]
  index: number
}

function CapabilityCard({ capability, index }: CapabilityCardProps) {
  const icon = iconMap[capability.icon] || <Shield className="w-6 h-6" />

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <GlassCard
        padding="lg"
        className={`h-full group relative overflow-hidden ${
          capability.isKeyFeature ? 'ring-2 ring-[var(--yoa-bright-green)]' : ''
        }`}
      >
        {/* KEY FEATURE Badge */}
        {capability.isKeyFeature && (
          <div
            className="absolute top-0 right-0 px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-bl-lg"
            style={{
              backgroundColor: 'var(--yoa-bright-green)',
              color: 'var(--yoa-dark-green)',
            }}
          >
            Key Feature
          </div>
        )}

        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
            style={{
              backgroundColor: capability.isKeyFeature
                ? 'rgba(132,189,0,0.2)'
                : 'rgba(0,168,107,0.15)',
              color: capability.isKeyFeature ? 'var(--yoa-bright-green)' : 'var(--yoa-accent)',
            }}
          >
            {icon}
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white group-hover:text-[var(--yoa-bright-green)] transition-colors">
              {capability.title}
            </h4>
          </div>
        </div>

        {/* Query Example */}
        <div
          className="p-4 rounded-lg mb-4 transition-all duration-300 group-hover:translate-x-1"
          style={{
            backgroundColor: 'rgba(162,170,173,0.08)',
            border: '1px solid rgba(162,170,173,0.15)',
          }}
        >
          <div className="flex items-start gap-3">
            <MessageSquare
              className="w-4 h-4 flex-shrink-0 mt-1"
              style={{ color: 'var(--yoa-cool-gray)' }}
            />
            <p className="text-sm italic" style={{ color: 'var(--yoa-cool-gray)' }}>
              "{capability.query}"
            </p>
          </div>
        </div>

        {/* Response */}
        <div
          className="p-4 rounded-lg mb-6 transition-all duration-300 group-hover:translate-x-1"
          style={{
            backgroundColor: capability.isKeyFeature
              ? 'rgba(132,189,0,0.08)'
              : 'rgba(0,168,107,0.08)',
            border: `1px solid ${
              capability.isKeyFeature ? 'rgba(132,189,0,0.2)' : 'rgba(0,168,107,0.15)'
            }`,
          }}
        >
          <div className="flex items-start gap-3">
            <ArrowRight
              className="w-4 h-4 flex-shrink-0 mt-1"
              style={{
                color: capability.isKeyFeature ? 'var(--yoa-bright-green)' : 'var(--yoa-accent)',
              }}
            />
            <p
              className="text-sm font-medium"
              style={{
                color: capability.isKeyFeature ? 'var(--yoa-bright-green)' : 'var(--yoa-accent)',
              }}
            >
              {capability.response}
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {capability.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: 'rgba(132,189,0,0.1)',
                border: '1px solid rgba(132,189,0,0.2)',
                color: 'var(--yoa-bright-green)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Hover Glow Effect */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: capability.isKeyFeature
              ? 'radial-gradient(circle at center, rgba(132,189,0,0.05) 0%, transparent 70%)'
              : 'radial-gradient(circle at center, rgba(0,168,107,0.05) 0%, transparent 70%)',
          }}
        />
      </GlassCard>
    </motion.div>
  )
}

export default SystemCapabilities
