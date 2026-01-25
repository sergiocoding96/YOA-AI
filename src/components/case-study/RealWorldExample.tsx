import { motion } from 'framer-motion'
import { GlassCard } from '@/components/shared'
import { systemCapabilitiesContent } from '@/data/content'
import { Clock, ArrowRight, Zap, Calculator, TrendingUp } from 'lucide-react'

export function RealWorldExample() {
  const { realWorldExample } = systemCapabilitiesContent

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto"
    >
      {/* Section Header */}
      <div className="text-center mb-8">
        <motion.h3
          className="text-2xl md:text-3xl font-bold text-white mb-2"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          {realWorldExample.title}
        </motion.h3>
        <p style={{ color: 'var(--yoa-cool-gray)' }}>
          See the measurable impact on daily operations
        </p>
      </div>

      <GlassCard padding="lg" className="overflow-hidden">
        {/* Before/After Comparison */}
        <div className="relative mb-8">
          <div className="grid md:grid-cols-2 gap-6 md:gap-12">
            {/* Current State (Before) */}
            <motion.div
              className="relative p-6 rounded-xl"
              style={{
                backgroundColor: 'rgba(239,68,68,0.08)',
                border: '1px solid rgba(239,68,68,0.2)',
              }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              {/* Label */}
              <div
                className="absolute -top-3 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: 'rgba(239,68,68,0.2)',
                  color: '#ef4444',
                  border: '1px solid rgba(239,68,68,0.3)',
                }}
              >
                Current State
              </div>

              <div className="flex items-start gap-4 mt-2">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: 'rgba(239,68,68,0.15)',
                  }}
                >
                  <Clock className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <p className="text-white font-medium mb-2">{realWorldExample.currentState}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-bold" style={{ color: '#ef4444' }}>
                      20
                    </span>
                    <span className="text-sm" style={{ color: 'var(--yoa-cool-gray)' }}>
                      minutes per query
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* After Automation */}
            <motion.div
              className="relative p-6 rounded-xl"
              style={{
                backgroundColor: 'rgba(132,189,0,0.08)',
                border: '1px solid rgba(132,189,0,0.2)',
              }}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              {/* Label */}
              <div
                className="absolute -top-3 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: 'rgba(132,189,0,0.2)',
                  color: 'var(--yoa-bright-green)',
                  border: '1px solid rgba(132,189,0,0.3)',
                }}
              >
                After Automation
              </div>

              <div className="flex items-start gap-4 mt-2">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor: 'rgba(132,189,0,0.15)',
                  }}
                >
                  <Zap className="w-6 h-6" style={{ color: 'var(--yoa-bright-green)' }} />
                </div>
                <div>
                  <p className="text-white font-medium mb-2">{realWorldExample.afterAutomation}</p>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-3xl font-bold"
                      style={{ color: 'var(--yoa-bright-green)' }}
                    >
                      3
                    </span>
                    <span className="text-sm" style={{ color: 'var(--yoa-cool-gray)' }}>
                      minutes per query
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Arrow for larger screens - positioned in the center gap */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <motion.div
              className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
              style={{
                backgroundColor: 'var(--yoa-dark-green)',
                border: '2px solid var(--yoa-bright-green)',
              }}
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <ArrowRight className="w-5 h-5" style={{ color: 'var(--yoa-bright-green)' }} />
            </motion.div>
          </div>

          {/* Mobile Arrow - shown between cards on mobile */}
          <div className="flex md:hidden justify-center -my-3 relative z-10">
            <motion.div
              className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
              style={{
                backgroundColor: 'var(--yoa-dark-green)',
                border: '2px solid var(--yoa-bright-green)',
                transform: 'rotate(90deg)',
              }}
            >
              <ArrowRight className="w-4 h-4" style={{ color: 'var(--yoa-bright-green)' }} />
            </motion.div>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px my-8"
          style={{
            background: 'linear-gradient(to right, transparent, rgba(132,189,0,0.3), transparent)',
          }}
        />

        {/* Impact Metrics */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Time Saved */}
          <motion.div
            className="p-6 rounded-xl text-center"
            style={{
              backgroundColor: 'rgba(0,168,107,0.08)',
              border: '1px solid rgba(0,168,107,0.2)',
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <div className="flex justify-center mb-4">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center"
                style={{
                  backgroundColor: 'rgba(0,168,107,0.15)',
                }}
              >
                <Calculator className="w-7 h-7" style={{ color: 'var(--yoa-accent)' }} />
              </div>
            </div>
            <h4
              className="text-sm font-semibold uppercase tracking-wider mb-3"
              style={{ color: 'var(--yoa-accent)' }}
            >
              Time Saved
            </h4>
            <p className="text-sm mb-4" style={{ color: 'var(--yoa-cool-gray)' }}>
              {realWorldExample.timeSaved}
            </p>
            <div className="text-4xl font-bold" style={{ color: 'var(--yoa-accent)' }}>
              283
              <span className="text-lg font-normal ml-1">hours/year</span>
            </div>
            <p className="text-xs mt-1" style={{ color: 'var(--yoa-cool-gray)' }}>
              per staff member
            </p>
          </motion.div>

          {/* Value Saved */}
          <motion.div
            className="p-6 rounded-xl text-center relative overflow-hidden"
            style={{
              backgroundColor: 'rgba(132,189,0,0.08)',
              border: '1px solid rgba(132,189,0,0.3)',
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            {/* Highlight effect */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                background:
                  'radial-gradient(circle at top right, rgba(132,189,0,0.3) 0%, transparent 60%)',
              }}
            />

            <div className="relative z-10">
              <div className="flex justify-center mb-4">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: 'rgba(132,189,0,0.2)',
                  }}
                >
                  <TrendingUp className="w-7 h-7" style={{ color: 'var(--yoa-bright-green)' }} />
                </div>
              </div>
              <h4
                className="text-sm font-semibold uppercase tracking-wider mb-3"
                style={{ color: 'var(--yoa-bright-green)' }}
              >
                Value Saved
              </h4>
              <p className="text-sm mb-4" style={{ color: 'var(--yoa-cool-gray)' }}>
                Annual savings per staff member
              </p>
              <div className="text-4xl font-bold" style={{ color: 'var(--yoa-bright-green)' }}>
                {realWorldExample.valueSaved}
              </div>
              <p className="text-xs mt-1" style={{ color: 'var(--yoa-cool-gray)' }}>
                in productivity gains
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Summary */}
        <motion.div
          className="mt-8 p-4 rounded-xl text-center"
          style={{
            backgroundColor: 'rgba(132,189,0,0.05)',
            border: '1px dashed rgba(132,189,0,0.3)',
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <p style={{ color: 'var(--yoa-cool-gray)' }}>
            <span className="text-white font-semibold">Multiply this</span> across your entire
            claims team to see the full impact.
            <span className="block mt-1 font-medium" style={{ color: 'var(--yoa-bright-green)' }}>
              5 staff members = 1,415 hours and 7+ million Naira saved annually.
            </span>
          </p>
        </motion.div>
      </GlassCard>
    </motion.div>
  )
}

export default RealWorldExample
