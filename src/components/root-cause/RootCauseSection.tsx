import { motion } from 'framer-motion'
import { Section, SectionHeading } from '@/components/shared'
import { HumanFactorsBreakdown } from './HumanFactorsBreakdown'
import { rootCauseContent } from '@/data/content'

export function RootCauseSection() {
  return (
    <Section id="root-cause" tag={rootCauseContent.sectionTag} tagColor="accent">
      {/* Headline */}
      <SectionHeading>{rootCauseContent.headline}</SectionHeading>

      {/* Transition statement */}
      <motion.div
        className="text-center mb-12 md:mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <p
          className="text-lg md:text-xl max-w-3xl mx-auto"
          style={{ color: 'var(--yoa-cool-gray)' }}
        >
          {rootCauseContent.transition}
        </p>

        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <div
            className="h-px w-16"
            style={{
              background: 'linear-gradient(90deg, transparent, var(--yoa-accent))',
            }}
          />
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--yoa-accent)' }} />
          <div
            className="h-px w-16"
            style={{
              background: 'linear-gradient(90deg, var(--yoa-accent), transparent)',
            }}
          />
        </div>
      </motion.div>

      {/* Human Factors Breakdown */}
      <HumanFactorsBreakdown />
    </Section>
  )
}

export default RootCauseSection
