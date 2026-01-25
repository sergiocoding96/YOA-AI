import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CaseStudySection, WorkflowComparison } from '@/components/case-study'
import { Section, GlassCard } from '@/components/shared'
import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle, Clock, FileText } from 'lucide-react'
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

        {/* Page Header */}
        <Section className="py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <span
              className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4"
              style={{
                backgroundColor: 'rgba(132, 189, 0, 0.1)',
                border: '1px solid rgba(132, 189, 0, 0.3)',
                color: 'var(--yoa-bright-green)',
              }}
            >
              Proposal for YOA Insurance Brokers
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Claims Knowledge Assistant
            </h1>
            <p className="text-lg mb-6" style={{ color: 'var(--yoa-cool-gray)' }}>
              A custom AI solution to eliminate knowledge bottlenecks, reduce senior staff interruptions,
              and accelerate claims processing across your organization.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--yoa-cool-gray)' }}>
                <Clock className="w-4 h-4" style={{ color: 'var(--yoa-bright-green)' }} />
                10-15 weeks implementation
              </div>
              <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--yoa-cool-gray)' }}>
                <CheckCircle className="w-4 h-4" style={{ color: 'var(--yoa-bright-green)' }} />
                Tailored to YOA workflows
              </div>
            </div>
          </motion.div>
        </Section>

        {/* Interactive Workflow Comparison */}
        <Section className="py-12">
          <WorkflowComparison />
        </Section>

        {/* YOA Case Study Content */}
        <CaseStudySection />

        {/* CTA to Schedule Call */}
        <Section className="py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <GlassCard padding="lg" className="text-center max-w-2xl mx-auto">
              <FileText className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--yoa-bright-green)' }} />
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Ready to move forward?
              </h2>
              <p className="text-lg mb-8" style={{ color: 'var(--yoa-cool-gray)' }}>
                Let's schedule a discovery call to discuss how this solution can transform your claims
                processing and answer any questions about the proposal.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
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
                  Schedule Discovery Call
                </a>
                <Link
                  to="/case-studies"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 border"
                  style={{
                    borderColor: 'var(--yoa-bright-green)',
                    color: 'var(--yoa-bright-green)',
                  }}
                >
                  View Our Other Work
                </Link>
              </div>
            </GlassCard>
          </motion.div>
        </Section>
      </main>

      <Footer />
    </div>
  )
}

export default YOAProposalPage
