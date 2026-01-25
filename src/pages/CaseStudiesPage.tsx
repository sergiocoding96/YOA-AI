import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Section, GlassCard } from '@/components/shared'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Play,
  Brain,
  Target,
  Users,
  Sparkles,
  GraduationCap,
  Map,
} from 'lucide-react'

interface CaseStudy {
  id: string
  title: string
  subtitle: string
  description: string
  type: string
  status: 'completed' | 'in-progress' | 'proposal'
  features: string[]
  icon: React.ReactNode
  link?: {
    type: 'vercel' | 'github' | 'internal'
    url: string
    label: string
  }
  hasVideo?: boolean
  exampleLink?: {
    url: string
    label: string
  }
}

const caseStudies: CaseStudy[] = [
  {
    id: 'leo-ai',
    title: 'Leo AI Agent',
    subtitle: 'Operations Agent for Insurance Teams',
    description:
      'Leo is an operations agent purpose-built for insurance teams. It handles complex policy queries, verifies coverage details in seconds, and supports claims processing workflows. Designed to free up senior staff time by answering the questions that interrupt their day.',
    type: 'AI Operations Agent',
    status: 'in-progress',
    features: [
      'Instant policy coverage verification',
      'Claims documentation guidance',
      'Natural language query interface',
      'Senior staff time recovery',
    ],
    icon: <Brain className="w-6 h-6" />,
    link: {
      type: 'vercel',
      url: 'https://leo-ai-proposal.vercel.app/',
      label: 'View Demo',
    },
    hasVideo: true,
  },
  {
    id: 'tennis-psychology',
    title: 'Tennis Attribution Trainer',
    subtitle: 'Sports Psychology Innovation',
    description:
      'A specialized tool designed in collaboration with sports psychologists to help competitive tennis players develop healthier attribution patterns. Athletes learn to attribute wins and losses to controllable factors, building mental resilience and reducing performance anxiety.',
    type: 'Sports Psychology Tool',
    status: 'in-progress',
    features: [
      'Pre/post-match attribution exercises',
      'Personalized mental skills training',
      'Progress visualization & insights',
      'Psychologist dashboard for monitoring',
    ],
    icon: <Target className="w-6 h-6" />,
    link: {
      type: 'github',
      url: 'https://github.com/sergiocoding96/tennis-attribution-trainer',
      label: 'View Repository',
    },
  },
  {
    id: 'tennis-academy',
    title: 'International Tennis Academy Platform',
    subtitle: 'Process Mapping, Platform & AI Training',
    description:
      'Complete digital transformation for an international tennis academy. We mapped all operational workflows, designed a custom platform architecture that increased productivity by 40%, and delivered hands-on AI training to coaching staff — enabling 3x efficiency in off-court tasks.',
    type: 'Digital Transformation',
    status: 'in-progress',
    features: [
      'End-to-end process mapping of academy workflows',
      'Custom platform & automation (+40% productivity)',
      'Coach AI training (3x efficiency in off-court tasks)',
      'Non-technical staff now creating AI tools independently',
    ],
    icon: <GraduationCap className="w-6 h-6" />,
    exampleLink: {
      url: 'https://claude.ai/public/artifacts/97aedb62-4313-4411-afcf-9bec7a92cdc4',
      label: 'See example created by trained staff',
    },
  },
]

function StatusBadge({ status }: { status: CaseStudy['status'] }) {
  const config = {
    completed: {
      label: 'Completed',
      bg: 'rgba(132, 189, 0, 0.15)',
      border: 'rgba(132, 189, 0, 0.3)',
      color: 'var(--yoa-bright-green)',
    },
    'in-progress': {
      label: 'In Progress',
      bg: 'rgba(0, 168, 107, 0.15)',
      border: 'rgba(0, 168, 107, 0.3)',
      color: 'var(--yoa-accent)',
    },
    proposal: {
      label: 'Proposal',
      bg: 'rgba(162, 170, 173, 0.15)',
      border: 'rgba(162, 170, 173, 0.3)',
      color: 'var(--yoa-cool-gray)',
    },
  }

  const { label, bg, border, color } = config[status]

  return (
    <span
      className="inline-block px-3 py-1 rounded-full text-xs font-medium"
      style={{ backgroundColor: bg, border: `1px solid ${border}`, color }}
    >
      {label}
    </span>
  )
}

function CaseStudyDetail({ study, index }: { study: CaseStudy; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <GlassCard padding="lg" hover glow className="h-full">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <div
                className="p-3 rounded-xl"
                style={{
                  backgroundColor: 'rgba(132, 189, 0, 0.15)',
                  border: '1px solid rgba(132, 189, 0, 0.2)',
                }}
              >
                <span style={{ color: 'var(--yoa-bright-green)' }}>{study.icon}</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{study.title}</h3>
                <p className="text-sm" style={{ color: 'var(--yoa-cool-gray)' }}>
                  {study.subtitle}
                </p>
              </div>
            </div>
            <StatusBadge status={study.status} />
          </div>

          {/* Type Badge */}
          <div className="mb-4">
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'var(--yoa-cool-gray)',
              }}
            >
              <Sparkles className="w-3 h-3" />
              {study.type}
            </span>
          </div>

          {/* Description */}
          <p className="text-sm mb-6 flex-grow" style={{ color: 'var(--yoa-cool-gray)' }}>
            {study.description}
          </p>

          {/* Video Placeholder */}
          {study.hasVideo && (
            <div
              className="mb-6 rounded-xl overflow-hidden aspect-video flex items-center justify-center"
              style={{
                backgroundColor: 'rgba(0, 0, 0, 0.3)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <div className="text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3"
                  style={{
                    backgroundColor: 'rgba(132, 189, 0, 0.2)',
                    border: '2px solid var(--yoa-bright-green)',
                  }}
                >
                  <Play className="w-6 h-6 ml-1" style={{ color: 'var(--yoa-bright-green)' }} />
                </div>
                <p className="text-sm" style={{ color: 'var(--yoa-cool-gray)' }}>
                  Demo video coming soon
                </p>
              </div>
            </div>
          )}

          {/* Features */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-white mb-3">Key Features</h4>
            <ul className="space-y-2">
              {study.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--yoa-bright-green)' }}
                  />
                  <span style={{ color: 'var(--yoa-cool-gray)' }}>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          {study.link && (
            <a
              href={study.link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-[1.02]"
              style={{
                background:
                  study.link.type === 'vercel'
                    ? 'linear-gradient(135deg, var(--yoa-dark-green), var(--yoa-accent))'
                    : 'transparent',
                border:
                  study.link.type === 'github' ? '1px solid var(--yoa-bright-green)' : 'none',
                color: study.link.type === 'vercel' ? 'white' : 'var(--yoa-bright-green)',
              }}
            >
              {study.link.type === 'github' ? (
                <Github className="w-4 h-4" />
              ) : (
                <ExternalLink className="w-4 h-4" />
              )}
              {study.link.label}
            </a>
          )}

          {/* Example Link for showcasing work */}
          {study.exampleLink && (
            <a
              href={study.exampleLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-[1.02] mb-3"
              style={{
                backgroundColor: 'rgba(132, 189, 0, 0.1)',
                border: '1px solid rgba(132, 189, 0, 0.3)',
                color: 'var(--yoa-bright-green)',
              }}
            >
              <Sparkles className="w-4 h-4" />
              {study.exampleLink.label}
            </a>
          )}

          {!study.link && !study.exampleLink && (
            <div
              className="text-center py-3 rounded-xl text-sm"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: 'var(--yoa-cool-gray)',
              }}
            >
              <Users className="w-4 h-4 inline mr-2" />
              Contact us for more details
            </div>
          )}
        </div>
      </GlassCard>
    </motion.div>
  )
}

export function CaseStudiesPage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main className="pt-24">
        {/* Back Navigation */}
        <Section className="py-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-[var(--yoa-bright-green)]"
            style={{ color: 'var(--yoa-cool-gray)' }}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </Section>

        {/* Page Header */}
        <Section className="py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span
              className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4"
              style={{
                backgroundColor: 'rgba(132, 189, 0, 0.1)',
                border: '1px solid rgba(132, 189, 0, 0.3)',
                color: 'var(--yoa-bright-green)',
              }}
            >
              Our Work
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              AI Transformation Projects
            </h1>
            <p className="text-lg" style={{ color: 'var(--yoa-cool-gray)' }}>
              Real projects where we're helping organizations adopt AI effectively — from process
              mapping to custom platforms to team training.
            </p>
          </motion.div>
        </Section>

        {/* Process Overview */}
        <Section className="py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {[
              { icon: <Map className="w-4 h-4" />, label: 'Process Mapping' },
              { icon: <Brain className="w-4 h-4" />, label: 'AI Development' },
              { icon: <GraduationCap className="w-4 h-4" />, label: 'Team Training' },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-4 py-2 rounded-full"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <span style={{ color: 'var(--yoa-bright-green)' }}>{item.icon}</span>
                <span className="text-sm" style={{ color: 'var(--yoa-cool-gray)' }}>
                  {item.label}
                </span>
              </div>
            ))}
          </motion.div>
        </Section>

        {/* Case Studies Grid */}
        <Section className="py-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((study, index) => (
              <CaseStudyDetail key={study.id} study={study} index={index} />
            ))}
          </div>
        </Section>

        {/* YOA Proposal CTA */}
        <Section className="py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <GlassCard padding="lg" className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold text-white mb-4">
                Interested in our YOA Insurance proposal?
              </h2>
              <p className="mb-6" style={{ color: 'var(--yoa-cool-gray)' }}>
                See our detailed proposal for building a Claims Knowledge Assistant for YOA Insurance
                Brokers.
              </p>
              <Link
                to="/yoa-proposal"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, var(--yoa-dark-green), var(--yoa-accent))',
                  color: 'white',
                }}
              >
                View YOA Proposal
              </Link>
            </GlassCard>
          </motion.div>
        </Section>

        {/* Contact CTA */}
        <Section className="py-16">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Have a project in mind?
            </h2>
            <p className="text-lg mb-8" style={{ color: 'var(--yoa-cool-gray)' }}>
              Let's discuss how we can help your team adopt AI effectively.
            </p>
            <a
              href="https://calendly.com/pedicel-marketing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, var(--yoa-dark-green), var(--yoa-accent))',
                color: 'white',
              }}
            >
              Schedule a Discovery Call
            </a>
          </motion.div>
        </Section>
      </main>

      <Footer />
    </div>
  )
}

export default CaseStudiesPage
