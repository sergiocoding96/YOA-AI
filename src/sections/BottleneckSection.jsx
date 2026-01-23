import React from 'react';
import { Clock, Zap } from 'lucide-react';
import { GlassCard, AnimatedSection, AnimatedCounter } from '../components';

/**
 * Bottleneck Section Component
 * Comparison of old way vs Aegis way
 */
const BottleneckSection = () => {
  const oldWayItems = [
    'Manual proposal drafting — 2 days minimum',
    'Knowledge trapped in emails and heads',
    'Reactive client management',
    'Limited to 100 claims monthly'
  ];

  const aegisWayItems = [
    'AI-generated proposals in 30 minutes',
    'Unified intelligence at your fingertips',
    'Predictive lead scoring & insights',
    'Scale to 210+ claims effortlessly'
  ];

  return (
    <section id="bottleneck" className="relative py-20 sm:py-28 md:py-36 lg:py-40 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16 sm:mb-20 md:mb-24 lg:mb-28">
          <span className="inline-block px-5 py-2 rounded-full text-sm font-medium mb-6 sm:mb-8 bg-neutral-500/10 border border-neutral-500/20 text-neutral-400">
            The Hard Truth
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 px-2">
            The <span className="text-neutral-400">Bottleneck</span> Holding You Back
          </h2>
          <p className="text-lg sm:text-xl max-w-3xl mx-auto text-neutral-400 px-2 leading-relaxed">
            Your expertise is limitless. Your bandwidth isn't.
          </p>
        </AnimatedSection>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* The Old Way */}
          <AnimatedSection direction="left" delay={0.2}>
            <GlassCard
              className="h-full border-zinc-700/50 bg-gradient-to-br from-zinc-800/20 to-transparent p-6 sm:p-8 lg:p-10"
              hover={false}
            >
              <div className="flex items-center gap-4 mb-8 sm:mb-10">
                <div className="p-3 rounded-xl bg-neutral-500/20 flex-shrink-0">
                  <Clock className="w-6 h-6 text-neutral-400" />
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-neutral-400">The Old Way</h3>
              </div>

              <ul className="space-y-5 sm:space-y-6">
                {oldWayItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-base sm:text-lg text-neutral-400">
                    <span className="text-zinc-500 mt-0.5 flex-shrink-0 text-lg">✕</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-white/[0.05]">
                <div className="text-3xl sm:text-4xl font-bold text-neutral-400">
                  <AnimatedCounter end={100} duration={2} />
                </div>
                <div className="text-sm sm:text-base text-zinc-600 mt-2">Claims per month ceiling</div>
              </div>
            </GlassCard>
          </AnimatedSection>

          {/* The Aegis Way */}
          <AnimatedSection direction="right" delay={0.4}>
            <GlassCard
              className="h-full bg-gradient-to-br from-primary-bright/[0.08] to-transparent border-primary-bright/30 p-6 sm:p-8 lg:p-10"
              hover={false}
            >
              <div className="flex items-center gap-4 mb-8 sm:mb-10">
                <div className="p-3 rounded-xl bg-primary-bright/20 flex-shrink-0">
                  <Zap className="w-6 h-6 text-primary-bright" />
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-primary-bright">The Aegis Way</h3>
              </div>

              <ul className="space-y-5 sm:space-y-6">
                {aegisWayItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-base sm:text-lg text-zinc-300">
                    <span className="text-primary-bright mt-0.5 flex-shrink-0 text-lg">✓</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-white/[0.05]">
                <div className="text-3xl sm:text-4xl font-bold glow-text text-primary-bright">
                  <AnimatedCounter end={210} suffix="+" duration={2.5} enableGlow />
                </div>
                <div className="text-sm sm:text-base text-zinc-500 mt-2">Claims unlocked monthly</div>
              </div>
            </GlassCard>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default BottleneckSection;
