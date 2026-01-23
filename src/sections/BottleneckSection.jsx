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
    <section id="bottleneck" className="relative py-24 sm:py-32 md:py-40 lg:py-48 overflow-hidden">
      <div className="w-full max-w-6xl mx-auto px-8 sm:px-12 lg:px-16">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-20 sm:mb-24 md:mb-28 lg:mb-32">
          <span className="inline-block px-6 py-2.5 rounded-full text-sm font-medium mb-8 sm:mb-10 bg-neutral-500/10 border border-neutral-500/20 text-neutral-400">
            The Hard Truth
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 sm:mb-10">
            The <span className="text-neutral-400">Bottleneck</span> Holding You Back
          </h2>
          <p className="text-lg sm:text-xl max-w-3xl mx-auto text-neutral-400 leading-relaxed">
            Your expertise is limitless. Your bandwidth isn't.
          </p>
        </AnimatedSection>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-10 lg:gap-14">
          {/* The Old Way */}
          <AnimatedSection direction="left" delay={0.2}>
            <GlassCard
              className="h-full border-zinc-700/50 bg-gradient-to-br from-zinc-800/20 to-transparent"
              hover={false}
              padding="spacious"
            >
              <div className="flex items-center gap-5 mb-10 sm:mb-12">
                <div className="p-4 rounded-2xl bg-neutral-500/20 flex-shrink-0">
                  <Clock className="w-7 h-7 text-neutral-400" />
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-neutral-400">The Old Way</h3>
              </div>

              <ul className="space-y-6 sm:space-y-8">
                {oldWayItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-5 text-base sm:text-lg text-neutral-400">
                    <span className="text-zinc-500 mt-0.5 flex-shrink-0 text-lg">✕</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-12 sm:mt-14 pt-10 sm:pt-12 border-t border-white/[0.05]">
                <div className="text-3xl sm:text-4xl font-bold text-neutral-400">
                  <AnimatedCounter end={100} duration={2} />
                </div>
                <div className="text-sm sm:text-base text-zinc-600 mt-3">Claims per month ceiling</div>
              </div>
            </GlassCard>
          </AnimatedSection>

          {/* The Aegis Way */}
          <AnimatedSection direction="right" delay={0.4}>
            <GlassCard
              className="h-full bg-gradient-to-br from-primary-bright/[0.08] to-transparent border-primary-bright/30"
              hover={false}
              padding="spacious"
            >
              <div className="flex items-center gap-5 mb-10 sm:mb-12">
                <div className="p-4 rounded-2xl bg-primary-bright/20 flex-shrink-0">
                  <Zap className="w-7 h-7 text-primary-bright" />
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-primary-bright">The Aegis Way</h3>
              </div>

              <ul className="space-y-6 sm:space-y-8">
                {aegisWayItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-5 text-base sm:text-lg text-zinc-300">
                    <span className="text-primary-bright mt-0.5 flex-shrink-0 text-lg">✓</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-12 sm:mt-14 pt-10 sm:pt-12 border-t border-white/[0.05]">
                <div className="text-3xl sm:text-4xl font-bold glow-text text-primary-bright">
                  <AnimatedCounter end={210} suffix="+" duration={2.5} enableGlow />
                </div>
                <div className="text-sm sm:text-base text-zinc-500 mt-3">Claims unlocked monthly</div>
              </div>
            </GlassCard>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default BottleneckSection;
