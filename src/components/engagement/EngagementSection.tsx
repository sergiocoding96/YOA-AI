import { motion } from 'framer-motion'
import { Section, SectionHeading } from '@/components/shared'
import { engagementContent } from '@/data/content'
import { EngagementTimeline } from './EngagementTimeline'
import { Handshake } from 'lucide-react'

interface EngagementSectionProps {
  className?: string
}

export function EngagementSection({ className = '' }: EngagementSectionProps) {
  return (
    <Section
      id="engagement"
      tag={engagementContent.sectionTag}
      tagColor="accent"
      className={className}
    >
      {/* Header */}
      <SectionHeading subtitle="We don't just build tools and disappear. We partner with you through every stage — from discovery to full adoption.">
        {engagementContent.headline.split(',')[0]},{' '}
        <span className="text-gradient">{engagementContent.headline.split(',')[1]?.trim()}</span>
      </SectionHeading>

      {/* Partnership Values */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {[
          {
            title: 'Collaborative Discovery',
            description:
              'We work alongside your team, not above them. Your insights shape the solution.',
          },
          {
            title: 'Transparent Process',
            description:
              'Clear milestones, regular updates, and no surprises. You know exactly where we are.',
          },
          {
            title: 'Adoption Focus',
            description:
              "We measure success by usage, not deployment. If your team isn't using it, we haven't succeeded.",
          },
        ].map((value, index) => (
          <motion.div
            key={value.title}
            className="p-6 rounded-xl border text-center"
            style={{
              background:
                'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
              borderColor: 'var(--glass-border)',
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: 'rgba(132, 189, 0, 0.15)' }}
            >
              <Handshake className="w-6 h-6" style={{ color: 'var(--yoa-bright-green)' }} />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
            <p className="text-sm" style={{ color: 'var(--yoa-cool-gray)' }}>
              {value.description}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Timeline */}
      <motion.div
        className="rounded-2xl p-6 md:p-10 border"
        style={{
          background:
            'linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.01) 100%)',
          borderColor: 'var(--glass-border)',
        }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="text-heading text-2xl text-white text-center mb-10">
          Our Engagement Timeline
        </h3>
        <EngagementTimeline />
      </motion.div>
    </Section>
  )
}

export default EngagementSection
