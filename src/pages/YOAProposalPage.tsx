import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CaseStudySection } from '@/components/case-study'
import { Section } from '@/components/shared'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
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
          >
            <span
              className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4"
              style={{
                backgroundColor: 'rgba(132, 189, 0, 0.1)',
                border: '1px solid rgba(132, 189, 0, 0.3)',
                color: 'var(--yoa-bright-green)',
              }}
            >
              Proposal
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              YOA Claims Knowledge Assistant
            </h1>
            <p className="text-lg max-w-2xl" style={{ color: 'var(--yoa-cool-gray)' }}>
              Our proposed AI-powered solution for transforming claims processing at YOA Insurance
              Brokers.
            </p>
          </motion.div>
        </Section>

        {/* YOA Case Study Content */}
        <CaseStudySection />

        {/* CTA to Schedule Call */}
        <Section className="py-16">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to discuss this proposal?
            </h2>
            <p className="text-lg mb-8" style={{ color: 'var(--yoa-cool-gray)' }}>
              Let's schedule a call to walk through the details and answer any questions.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#"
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
          </motion.div>
        </Section>
      </main>

      <Footer />
    </div>
  )
}

export default YOAProposalPage
