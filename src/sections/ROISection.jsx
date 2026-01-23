import React from 'react';
import { TrendingUp, Zap, Clock } from 'lucide-react';
import { GlassCard, AnimatedSection, AnimatedCounter, HeroStat, ROICalculator } from '../components';

/**
 * ROI Section Component
 * Bento grid with key metrics and ROI calculator
 */
const ROISection = () => {
  return (
    <section id="roi" className="relative py-28 sm:py-36 md:py-44 lg:py-52 overflow-hidden">
      <div className="w-full max-w-6xl mx-auto px-8 sm:px-12 lg:px-16">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-20 sm:mb-24 md:mb-28 lg:mb-32">
          <span className="inline-block px-6 py-2.5 rounded-full text-sm font-medium mb-8 sm:mb-10 bg-primary-bright/10 border border-primary-bright/20 text-primary-bright">
            The ROI Engine
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
            Numbers That <span className="glow-text text-primary-bright">Speak</span>
          </h2>
        </AnimatedSection>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 mb-20">
          {/* Hero Stat - Claims */}
          <AnimatedSection delay={0.2} className="md:col-span-2 md:row-span-2">
            <GlassCard hover={false} className="h-full relative overflow-hidden" padding="spacious">
              {/* Background Glow */}
              <div
                className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-30 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, rgba(132,189,0,0.6) 0%, transparent 70%)',
                  filter: 'blur(50px)'
                }}
              />

              <div className="relative z-10 h-full flex flex-col justify-center py-10 sm:py-14 lg:py-16">
                <div className="flex items-center gap-4 mb-8">
                  <TrendingUp className="w-7 h-7 text-primary-bright flex-shrink-0" />
                  <span className="text-sm sm:text-base uppercase tracking-wider text-neutral-400">
                    Monthly Claims Capacity
                  </span>
                </div>

                <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold glow-number text-primary-bright mb-6">
                  <AnimatedCounter end={210} suffix="+" duration={3} enableGlow />
                </div>

                <p className="text-lg sm:text-xl text-neutral-400 leading-relaxed">
                  Up from 100 — that's a{' '}
                  <span className="text-white font-semibold">110% increase</span>
                </p>
              </div>
            </GlassCard>
          </AnimatedSection>

          {/* Speed Stat */}
          <AnimatedSection delay={0.3}>
            <GlassCard hover={false} className="h-full" padding="default">
              <Zap className="w-8 h-8 text-secondary mb-6" />
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary mb-4">
                <AnimatedCounter end={80} suffix="%" duration={2.5} />
              </div>
              <p className="text-base sm:text-lg text-neutral-400">Faster Queries</p>
            </GlassCard>
          </AnimatedSection>

          {/* Time Stat */}
          <AnimatedSection delay={0.4}>
            <GlassCard hover={false} className="h-full" padding="default">
              <Clock className="w-8 h-8 text-accent mb-6" />
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-accent mb-4">
                <AnimatedCounter end={30} duration={2.5} />
                <span className="text-2xl sm:text-3xl ml-2">min</span>
              </div>
              <p className="text-base sm:text-lg text-neutral-400">Proposal Time</p>
            </GlassCard>
          </AnimatedSection>
        </div>

        {/* ROI Calculator */}
        <AnimatedSection delay={0.5}>
          <ROICalculator />
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ROISection;
