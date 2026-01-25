import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { WorkflowComparison } from '@/components/case-study'
import { ROISection } from '@/components/roi'
import { EngagementTimeline } from '@/components/engagement/EngagementTimeline'
import { Section, GlassCard, SectionHeading } from '@/components/shared'
import { Link } from 'react-router-dom'
import { ArrowLeft, Handshake } from 'lucide-react'
import { motion } from 'framer-motion'

export function YOAProposalPage() {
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

        {/* Interactive Workflow Comparison - Main Content */}
        <Section className="py-8">
          <WorkflowComparison />
        </Section>

        {/* ROI Calculator */}
        <ROISection />

        {/* Partnership Section */}
        <Section id="partnership" tag="Our Approach" tagColor="accent" className="py-16">
          <SectionHeading subtitle="We don't just build tools and disappear. We partner with you through every stage — from discovery to full adoption.">
            A partnership, <span className="text-gradient">not a project</span>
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

        {/* Simple CTA */}
        <Section className="py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <GlassCard padding="lg" className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Interested in learning more?
              </h2>
              <p className="text-lg mb-8" style={{ color: 'var(--yoa-cool-gray)' }}>
                Explore our other projects and see how we're helping organizations adopt AI effectively.
              </p>
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, var(--yoa-dark-green), var(--yoa-accent))',
                  color: 'white',
                }}
              >
                View Our Other Work
              </Link>
            </GlassCard>
          </motion.div>
        </Section>
      </main>

      <Footer />
    </div>
  )
}

export default YOAProposalPage
