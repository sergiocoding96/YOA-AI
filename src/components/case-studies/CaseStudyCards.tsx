import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Section, SectionHeading, GlassCard } from '@/components/shared'
import { Brain, Target, GraduationCap, ArrowRight, ExternalLink, Github } from 'lucide-react'

interface CaseStudyCard {
  id: string
  title: string
  subtitle: string
  description: string
  icon: React.ReactNode
  badges: { label: string; color: 'green' | 'accent' | 'purple' }[]
  link?: {
    type: 'external' | 'github'
    url: string
  }
}

const caseStudies: CaseStudyCard[] = [
  {
    id: 'leo-ai',
    title: 'Leo AI Agent',
    subtitle: 'Operations Agent for Food Distribution',
    description:
      'Invoice automation, order management via WhatsApp/Telegram, and on-demand business intelligence for food importers.',
    icon: <Brain className="w-6 h-6" />,
    badges: [{ label: 'AI Agent', color: 'green' }],
    link: {
      type: 'external',
      url: 'https://leo-ai-proposal.vercel.app/',
    },
  },
  {
    id: 'tennis-psychology',
    title: 'Tennis Attribution Trainer',
    subtitle: 'Sports Psychology Innovation',
    description:
      'Helping competitive athletes build mental resilience through structured attribution exercises.',
    icon: <Target className="w-6 h-6" />,
    badges: [{ label: 'Tool Development', color: 'accent' }],
    link: {
      type: 'github',
      url: 'https://github.com/sergiocoding96/tennis-attribution-trainer',
    },
  },
  {
    id: 'tennis-academy',
    title: 'Tennis Academy Platform',
    subtitle: 'Process Mapping, Platform & AI Training',
    description:
      '+40% productivity through custom platform. Coaches now 3x more efficient in off-court tasks.',
    icon: <GraduationCap className="w-6 h-6" />,
    badges: [
      { label: 'Tool Development', color: 'accent' },
      { label: 'AI Training', color: 'purple' },
    ],
  },
]

function BadgeList({ badges }: { badges: CaseStudyCard['badges'] }) {
  const colorConfig = {
    green: {
      bg: 'rgba(132, 189, 0, 0.15)',
      border: 'rgba(132, 189, 0, 0.3)',
      color: 'var(--yoa-bright-green)',
    },
    accent: {
      bg: 'rgba(0, 168, 107, 0.15)',
      border: 'rgba(0, 168, 107, 0.3)',
      color: 'var(--yoa-accent)',
    },
    purple: {
      bg: 'rgba(139, 92, 246, 0.15)',
      border: 'rgba(139, 92, 246, 0.3)',
      color: '#a78bfa',
    },
  }

  return (
    <div className="flex flex-wrap gap-1">
      {badges.map((badge, i) => {
        const { bg, border, color } = colorConfig[badge.color]
        return (
          <span
            key={i}
            className="inline-block px-2 py-0.5 rounded-full text-xs font-medium"
            style={{ backgroundColor: bg, border: `1px solid ${border}`, color }}
          >
            {badge.label}
          </span>
        )
      })}
    </div>
  )
}

function CaseStudyPreviewCard({ study, index }: { study: CaseStudyCard; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <GlassCard padding="md" hover glow className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div
            className="p-2.5 rounded-xl"
            style={{
              backgroundColor: 'rgba(132, 189, 0, 0.15)',
              border: '1px solid rgba(132, 189, 0, 0.2)',
            }}
          >
            <span style={{ color: 'var(--yoa-bright-green)' }}>{study.icon}</span>
          </div>
          <BadgeList badges={study.badges} />
        </div>

        {/* Content */}
        <h3 className="text-lg font-bold text-white mb-1">{study.title}</h3>
        <p className="text-sm mb-3" style={{ color: 'var(--yoa-accent)' }}>
          {study.subtitle}
        </p>
        <p className="text-sm mb-4 flex-grow" style={{ color: 'var(--yoa-cool-gray)' }}>
          {study.description}
        </p>

        {/* Link */}
        {study.link && (
          <a
            href={study.link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-[var(--yoa-bright-green)]"
            style={{ color: 'var(--yoa-accent)' }}
          >
            {study.link.type === 'github' ? (
              <>
                <Github className="w-4 h-4" />
                View Repository
              </>
            ) : (
              <>
                <ExternalLink className="w-4 h-4" />
                View Demo
              </>
            )}
          </a>
        )}
      </GlassCard>
    </motion.div>
  )
}

export function CaseStudyCards() {
  return (
    <Section id="case-studies" className="py-20 md:py-28">
      <div className="text-center mb-12">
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
        <SectionHeading subtitle="See how we're helping organizations adopt AI effectively — from process mapping to custom platforms to team training.">
          Real projects. Real transformation.
        </SectionHeading>
      </div>

      {/* Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {caseStudies.map((study, index) => (
          <CaseStudyPreviewCard key={study.id} study={study} index={index} />
        ))}
      </div>

      {/* View All Link */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Link
          to="/case-studies"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, var(--yoa-dark-green), var(--yoa-accent))',
            color: 'white',
          }}
        >
          View All Case Studies
          <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </Section>
  )
}

export default CaseStudyCards
