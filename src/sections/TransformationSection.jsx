import React, { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { GlassCard, AnimatedSection } from '../components';

/**
 * Transformation Section Component
 * Animated bar chart and metrics comparison table
 */
const TransformationSection = () => {
  const [barWidth, setBarWidth] = useState({ old: 0, new: 0 });
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  useEffect(() => {
    if (inView) {
      const duration = 1500;
      const steps = 60;
      const interval = duration / steps;
      let step = 0;

      const timer = setInterval(() => {
        step++;
        const progress = step / steps;
        const easeOut = 1 - Math.pow(1 - progress, 3);

        setBarWidth({
          old: 47.6 * easeOut, // 100/210 = ~47.6%
          new: 100 * easeOut
        });

        if (step >= steps) clearInterval(timer);
      }, interval);

      return () => clearInterval(timer);
    }
  }, [inView]);

  const metricsData = [
    { metric: 'Monthly Claims Capacity', before: '100', after: '210+', improvement: '+110%' },
    { metric: 'Proposal Generation Time', before: '2 days', after: '30 min', improvement: '-96%' },
    { metric: 'Knowledge Query Response', before: 'Hours', after: 'Seconds', improvement: '~80% faster' },
    { metric: 'Consistency Rate', before: 'Variable', after: '99%', improvement: 'Standardized' },
    { metric: 'After-Hours Availability', before: 'None', after: '24/7', improvement: '∞' }
  ];

  return (
    <section id="transformation" className="relative py-24 sm:py-32 md:py-40 lg:py-48 overflow-hidden">
      <div className="w-full max-w-6xl mx-auto px-8 sm:px-12 lg:px-16">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-20 sm:mb-24 md:mb-28 lg:mb-32">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 sm:mb-10">
            The <span className="gradient-text">Transformation</span> Visualized
          </h2>
          <p className="text-lg sm:text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            A clear comparison of capacity before and after Aegis
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <GlassCard hover={false} padding="spacious">
            {/* Bar Chart */}
            <div ref={ref} className="space-y-12 mb-16">
              {/* Before Bar */}
              <div>
                <div className="flex justify-between items-center mb-5">
                  <span className="text-sm sm:text-base font-medium text-neutral-400">
                    Current Capacity (Manual)
                  </span>
                  <span className="text-2xl sm:text-3xl font-bold text-neutral-400">100</span>
                </div>
                <div className="h-16 sm:h-18 bg-zinc-800/50 rounded-xl overflow-hidden relative">
                  <div
                    className="h-full rounded-xl transition-all duration-1000 ease-out flex items-center justify-end pr-5"
                    style={{
                      width: `${barWidth.old}%`,
                      background: 'linear-gradient(90deg, #3f3f46 0%, #52525b 100%)'
                    }}
                  >
                    {barWidth.old > 20 && (
                      <span className="text-sm font-semibold text-zinc-400">100 claims/mo</span>
                    )}
                  </div>
                </div>
              </div>

              {/* After Bar */}
              <div>
                <div className="flex justify-between items-center mb-5">
                  <span className="text-sm sm:text-base font-medium text-primary-bright">
                    With Aegis Intelligence
                  </span>
                  <span className="text-2xl sm:text-3xl font-bold glow-text text-primary-bright">210+</span>
                </div>
                <div className="h-16 sm:h-18 bg-zinc-800/50 rounded-xl overflow-hidden relative">
                  <div
                    className="h-full rounded-xl transition-all duration-1000 ease-out flex items-center justify-end pr-5"
                    style={{
                      width: `${barWidth.new}%`,
                      background: 'linear-gradient(90deg, #007B5F 0%, #84BD00 50%, #00D67F 100%)'
                    }}
                  >
                    {barWidth.new > 30 && (
                      <span className="text-sm font-semibold text-white">210+ claims/mo</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Metrics Table */}
            <div className="border-t border-white/[0.1] pt-12">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px]">
                  <thead>
                    <tr className="border-b border-white/[0.1]">
                      <th className="text-left py-6 text-sm sm:text-base font-semibold text-neutral-400">
                        Metric
                      </th>
                      <th className="text-center py-6 text-sm sm:text-base font-semibold text-neutral-400">
                        Before
                      </th>
                      <th className="text-center py-6 text-sm sm:text-base font-semibold text-primary-bright">
                        With Aegis
                      </th>
                      <th className="text-right py-6 text-sm sm:text-base font-semibold text-accent">
                        Improvement
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {metricsData.map((row, i) => (
                      <tr
                        key={i}
                        className="border-b border-white/[0.05] hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="py-6 text-sm sm:text-base text-zinc-300">{row.metric}</td>
                        <td className="py-6 text-center text-sm sm:text-base text-neutral-400">{row.before}</td>
                        <td className="py-6 text-center text-sm sm:text-base font-semibold text-primary-bright">
                          {row.after}
                        </td>
                        <td className="py-6 text-right text-sm sm:text-base font-semibold text-accent">
                          {row.improvement}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </GlassCard>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default TransformationSection;
