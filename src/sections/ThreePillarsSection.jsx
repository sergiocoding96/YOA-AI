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
          hover: 'group-hover:shadow-[0_0_30px_rgba(0,123,95,0.3)]'
        };
      case 'primary':
        return {
          bg: 'bg-primary-bright/20',
          text: 'text-primary-bright',
          hover: 'group-hover:shadow-[0_0_30px_rgba(132,189,0,0.3)]'
        };
      case 'accent':
        return {
          bg: 'bg-accent/20',
          text: 'text-accent',
          hover: 'group-hover:shadow-[0_0_30px_rgba(0,214,127,0.3)]'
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
    <section id="pillars" className="relative py-20 sm:py-28 md:py-36 lg:py-40 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16 sm:mb-20 md:mb-24 lg:mb-28">
          <span className="inline-block px-5 py-2 rounded-full text-sm font-medium mb-6 sm:mb-8 bg-secondary/10 border border-secondary/20 text-secondary">
            The Solution
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 px-2">
            Three Pillars of <span className="gradient-text">Intelligence</span>
          </h2>
        </AnimatedSection>

        {/* Pillars Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, i) => {
            const colors = getColorClasses(pillar.color);
            const Icon = pillar.icon;

            return (
              <AnimatedSection key={i} delay={0.2 + i * 0.15}>
                <GlassCard className={`group h-full p-6 sm:p-8 lg:p-10 ${colors.hover}`}>
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-300 group-hover:scale-110 ${colors.bg}`}
                  >
                    <Icon className={`w-8 h-8 ${colors.text}`} />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-white">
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
