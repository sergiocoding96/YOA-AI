import { motion } from 'framer-motion'
import { GlowButton } from '@/components/shared'
import { ctaContent } from '@/data/content'
import { Calendar, FileText } from 'lucide-react'

interface CTASectionProps {
  className?: string
}

export function CTASection({ className = '' }: CTASectionProps) {
  return (
    <section className={`relative py-24 overflow-hidden ${className}`}>
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Gradient orbs */}
        <div
          className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(0, 123, 95, 0.4) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(132, 189, 0, 0.3) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(132,189,0,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(132,189,0,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Content */}
      <div className="container relative z-10">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Headline */}
          <motion.h2
            className="text-display text-3xl md:text-4xl lg:text-5xl text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {ctaContent.headline.split('?')[0]}?
          </motion.h2>

          {/* Subheadline */}
          <motion.p
            className="text-lg md:text-xl max-w-2xl mx-auto mb-10"
            style={{ color: 'var(--yoa-cool-gray)' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {ctaContent.subheadline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <GlowButton
              size="lg"
              icon={<Calendar className="w-5 h-5" />}
              iconPosition="left"
              onClick={() => {
                // Open scheduling link
                window.open('https://calendly.com/pedicel-marketing', '_blank')
              }}
            >
              {ctaContent.primaryCta}
            </GlowButton>

            <GlowButton
              variant="secondary"
              size="lg"
              icon={<FileText className="w-5 h-5" />}
              iconPosition="left"
              onClick={() => {
                const caseStudySection = document.getElementById('case-study')
                caseStudySection?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              {ctaContent.secondaryCta}
            </GlowButton>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            className="mt-12 flex flex-wrap justify-center items-center gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {[
              { label: 'Free Discovery Call', sublabel: '30 minutes' },
              { label: 'No Commitment', sublabel: "Learn what's possible" },
              { label: 'Custom ROI Analysis', sublabel: 'For your business' },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                className="flex items-center gap-2"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
              >
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: 'var(--yoa-bright-green)' }}
                />
                <div className="text-left">
                  <p className="text-sm font-medium text-white">{item.label}</p>
                  <p className="text-xs" style={{ color: 'var(--yoa-cool-gray)' }}>
                    {item.sublabel}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom accent */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, var(--yoa-bright-green), transparent)',
          }}
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 0.5, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </div>
    </section>
  )
}

export default CTASection
