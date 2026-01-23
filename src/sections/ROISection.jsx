import React from 'react';
import { TrendingUp, Zap, Clock } from 'lucide-react';
import { GlassCard, AnimatedSection, AnimatedCounter, HeroStat, ROICalculator } from '../components';

/**
 * ROI Section Component
 * Bento grid with key metrics and ROI calculator
 */
const ROISection = () => {
  return (
    <section id="roi" className="relative py-20 sm:py-28 md:py-36 lg:py-40 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16 sm:mb-20 md:mb-24 lg:mb-28">
          <span className="inline-block px-5 py-2 rounded-full text-sm font-medium mb-6 sm:mb-8 bg-primary-bright/10 border border-primary-bright/20 text-primary-bright">
            The ROI Engine
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 px-2">
            Numbers That <span className="glow-text text-primary-bright">Speak</span>
          </h2>
        </AnimatedSection>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {/* Hero Stat - Claims */}
          <AnimatedSection delay={0.2} className="md:col-span-2 md:row-span-2">
            <GlassCard hover={false} className="h-full relative overflow-hidden p-6 sm:p-8 lg:p-10">
              {/* Background Glow */}
              <div
                className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-30 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, rgba(132,189,0,0.6) 0%, transparent 70%)',
                  filter: 'blur(50px)'
                }}
              />

              <div className="relative z-10 h-full flex flex-col justify-center py-8 sm:py-10 lg:py-12">
                <div className="flex items-center gap-3 mb-6">
                  <TrendingUp className="w-6 h-6 text-primary-bright flex-shrink-0" />
                  <span className="text-sm sm:text-base uppercase tracking-wider text-neutral-400">
                    Monthly Claims Capacity
                  </span>
                </div>

                <div className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold glow-number text-primary-bright mb-4">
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
            <GlassCard hover={false} className="h-full p-6 sm:p-8">
              <Zap className="w-7 h-7 text-secondary mb-4 sm:mb-5" />
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary mb-3">
                <AnimatedCounter end={80} suffix="%" duration={2.5} />
              </div>
              <p className="text-base sm:text-lg text-neutral-400">Faster Queries</p>
            </GlassCard>
          </AnimatedSection>

          {/* Time Stat */}
          <AnimatedSection delay={0.4}>
            <GlassCard hover={false} className="h-full p-6 sm:p-8">
              <Clock className="w-7 h-7 text-accent mb-4 sm:mb-5" />
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-accent mb-3">
                <AnimatedCounter end={30} duration={2.5} />
                <span className="text-2xl sm:text-3xl ml-1">min</span>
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
