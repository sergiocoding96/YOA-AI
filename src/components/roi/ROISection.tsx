import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Section, SectionHeading } from '@/components/shared'
import { ROICalculator, type ROIResults, calculateROI } from './ROICalculator'
import { ValueComparisonChart } from './ValueComparisonChart'
import { PaybackTimeline } from './PaybackTimeline'
import { BusinessImpactTable } from './BusinessImpactTable'

// Default results for initial render
const defaultResults: ROIResults = calculateROI({
  claimsPerMonth: 100,
  queriesPerClaim: 3,
  currentQueryTime: 20,
  hourlyRate: 5000,
})

export function ROISection() {
  const [results, setResults] = useState<ROIResults>(defaultResults)

  const handleResultsChange = useCallback((newResults: ROIResults) => {
    setResults(newResults)
  }, [])

  return (
    <Section
      id="roi-calculator"
      tag="Calculate Your ROI"
      tagColor="green"
      className="relative overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-[120px]"
          style={{ background: 'var(--yoa-dark-green)' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 blur-[100px]"
          style={{ background: 'var(--yoa-bright-green)' }}
        />
      </div>

      <div className="relative z-10">
        <SectionHeading subtitle="Adjust the sliders to match your business and see projected savings in real-time">
          See what this could mean for your business
        </SectionHeading>

        {/* Main Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <ROICalculator onResultsChange={handleResultsChange} />
        </motion.div>

        {/* Charts Section */}
        <motion.div
          className="grid md:grid-cols-2 gap-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <ValueComparisonChart results={results} />
          <PaybackTimeline results={results} />
        </motion.div>

        {/* Business Impact Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <BusinessImpactTable results={results} />
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          className="text-center mt-8 text-sm max-w-2xl mx-auto"
          style={{ color: 'var(--yoa-cool-gray)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          These projections are estimates based on industry benchmarks and typical implementation
          outcomes. Actual results may vary based on your specific business context and
          implementation approach.
        </motion.p>
      </div>
    </Section>
  )
}

export default ROISection
