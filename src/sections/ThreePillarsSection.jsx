import React from 'react';
import { Database, FileText, Brain } from 'lucide-react';
import { GlassCard, AnimatedSection } from '../components';

/**
 * Three Pillars Section Component
 * Feature cards for Knowledge Bank, Proposal Engine, and Predictive Analytics
 */
const ThreePillarsSection = () => {
  const pillars = [
    {
      icon: Database,
      title: 'Sovereign Knowledge Bank',
      desc: 'Your proprietary data, policies, and expertise — securely unified in an AI-accessible library. Instant recall, zero friction.',
      color: 'secondary' // #007B5F
    },
    {
      icon: FileText,
      title: 'The Proposal Engine',
      desc: 'Bespoke, client-tailored proposals generated in minutes. Every document carries your voice, backed by AI precision.',
      color: 'primary' // #84BD00
    },
    {
      icon: Brain,
      title: 'Predictive Analytics',
      desc: 'AI-suggested coverage mix based on client profiles, market trends, and historical success patterns.',
      color: 'accent' // #00D67F
    }
  ];

  const getColorClasses = (color) => {
    switch (color) {
      case 'secondary':
        return {
          bg: 'bg-secondary/20',
          text: 'text-secondary',
          hover: 'group-hover:shadow-[0_0_40px_rgba(0,123,95,0.25)]'
        };
      case 'primary':
        return {
          bg: 'bg-primary-bright/20',
          text: 'text-primary-bright',
          hover: 'group-hover:shadow-[0_0_40px_rgba(132,189,0,0.25)]'
        };
      case 'accent':
        return {
          bg: 'bg-accent/20',
          text: 'text-accent',
          hover: 'group-hover:shadow-[0_0_40px_rgba(0,214,127,0.25)]'
        };
      default:
        return {
          bg: 'bg-white/10',
          text: 'text-white',
          hover: ''
        };
    }
  };

  return (
    <section id="pillars" className="relative py-28 sm:py-36 md:py-44 lg:py-52 overflow-hidden">
      <div className="w-full max-w-6xl mx-auto px-8 sm:px-12 lg:px-16">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-20 sm:mb-24 md:mb-28 lg:mb-32">
          <span className="inline-block px-6 py-2.5 rounded-full text-sm font-medium mb-8 sm:mb-10 bg-secondary/10 border border-secondary/20 text-secondary">
            The Solution
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
            Three Pillars of <span className="gradient-text">Intelligence</span>
          </h2>
        </AnimatedSection>

        {/* Pillars Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {pillars.map((pillar, i) => {
            const colors = getColorClasses(pillar.color);
            const Icon = pillar.icon;

            return (
              <AnimatedSection key={i} delay={0.2 + i * 0.15}>
                <GlassCard className={`group h-full ${colors.hover}`} padding="spacious">
                  <div
                    className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-10 transition-transform duration-300 group-hover:scale-110 ${colors.bg}`}
                  >
                    <Icon className={`w-10 h-10 ${colors.text}`} />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold mb-5 text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </GlassCard>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ThreePillarsSection;
