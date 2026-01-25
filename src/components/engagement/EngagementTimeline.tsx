import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { engagementContent } from '@/data/content'
import { Check, Clock, FileSearch, Cog, Users, HeartHandshake } from 'lucide-react'

const phaseIcons = [FileSearch, Cog, Cog, Users, HeartHandshake]

interface EngagementTimelineProps {
  className?: string
}

export function EngagementTimeline({ className = '' }: EngagementTimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(timelineRef, { once: true, margin: '-100px' })

  return (
    <div ref={timelineRef} className={className}>
      {/* Timeline Container */}
      <div className="relative">
        {/* Vertical Line (hidden on mobile) */}
        <div
          className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
          style={{ backgroundColor: 'var(--glass-border)' }}
        />

        {/* Timeline Items */}
        <div className="space-y-8 md:space-y-0">
          {engagementContent.phases.map((phase, index) => {
            const Icon = phaseIcons[index] || Check
            const isEven = index % 2 === 0

            return (
              <motion.div
                key={phase.phase}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                {/* Content Card */}
                <div
                  className={`flex-1 md:w-[calc(50%-2rem)] ${
                    isEven ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'
                  }`}
                >
                  <div
                    className="inline-block rounded-xl p-6 border"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
                      borderColor: 'var(--glass-border)',
                    }}
                  >
                    {/* Phase Header */}
                    <div
                      className={`flex items-center gap-3 mb-3 ${
                        isEven ? 'md:flex-row-reverse md:justify-start' : ''
                      }`}
                    >
                      <span
                        className="text-xs font-semibold px-2 py-1 rounded"
                        style={{
                          backgroundColor: 'rgba(132, 189, 0, 0.2)',
                          color: 'var(--yoa-bright-green)',
                        }}
                      >
                        Phase {phase.phase}
                      </span>
                      <div
                        className="flex items-center gap-1 text-xs"
                        style={{ color: 'var(--yoa-cool-gray)' }}
                      >
                        <Clock className="w-3 h-3" />
                        <span>{phase.duration}</span>
                      </div>
                    </div>

                    {/* Phase Name */}
                    <h4 className="text-lg font-semibold text-white mb-3">{phase.name}</h4>

                    {/* Deliverables */}
                    <ul
                      className={`space-y-1 text-sm ${isEven ? 'md:text-right' : 'md:text-left'}`}
                      style={{ color: 'var(--yoa-cool-gray)' }}
                    >
                      {phase.deliverables.map((deliverable, dIndex) => (
                        <li
                          key={dIndex}
                          className={`flex items-center gap-2 ${
                            isEven ? 'md:flex-row-reverse' : ''
                          }`}
                        >
                          <Check
                            className="w-3 h-3 flex-shrink-0"
                            style={{ color: 'var(--yoa-bright-green)' }}
                          />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Center Icon (Desktop) */}
                <motion.div
                  className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full items-center justify-center z-10"
                  style={{
                    background: 'linear-gradient(135deg, var(--yoa-dark-green), var(--yoa-accent))',
                    boxShadow: '0 0 20px rgba(132, 189, 0, 0.3)',
                  }}
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: index * 0.15 + 0.2 }}
                >
                  <Icon className="w-5 h-5 text-white" />
                </motion.div>

                {/* Mobile Icon */}
                <div
                  className="md:hidden w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background: 'linear-gradient(135deg, var(--yoa-dark-green), var(--yoa-accent))',
                  }}
                >
                  <Icon className="w-4 h-4 text-white" />
                </div>

                {/* Spacer for opposite side (desktop) */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Total Timeline Summary */}
      <motion.div
        className="mt-12 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <div
          className="inline-flex items-center gap-3 px-6 py-3 rounded-full border"
          style={{
            backgroundColor: 'rgba(132, 189, 0, 0.1)',
            borderColor: 'rgba(132, 189, 0, 0.2)',
          }}
        >
          <Clock className="w-4 h-4" style={{ color: 'var(--yoa-bright-green)' }} />
          <span className="text-white font-medium">Total: 10-15 weeks to full deployment</span>
        </div>
      </motion.div>
    </div>
  )
}

export default EngagementTimeline
