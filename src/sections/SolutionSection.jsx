import React, { useState } from 'react';
import { Database, FileText, Brain, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks';

/**
 * Solution Section - Apple-inspired feature showcase
 * Interactive cards with hover effects and clean typography
 */
const SolutionSection = () => {
  const [headerRef, headerVisible] = useScrollReveal();
  const [cardsRef, cardsVisible] = useScrollReveal();
  const [activeCard, setActiveCard] = useState(null);

  const pillars = [
    {
      id: 'knowledge',
      icon: Database,
      title: 'Knowledge Bank',
      subtitle: 'Your institutional memory, digitized.',
      description: 'All your policies, procedures, and expertise unified in an AI-accessible library. Instant recall, zero friction.',
      features: ['Policy Documentation', 'Procedure Library', 'Client History', 'Market Intelligence'],
      color: '#007B5F',
    },
    {
      id: 'proposal',
      icon: FileText,
      title: 'Proposal Engine',
      subtitle: 'Bespoke proposals in minutes.',
      description: 'Client-tailored proposals generated with AI precision. Every document carries your voice, your standards.',
      features: ['Auto-Generated Drafts', 'Brand Consistency', 'Client Customization', 'Version Control'],
      color: '#84BD00',
    },
    {
      id: 'analytics',
      icon: Brain,
      title: 'Predictive Analytics',
      subtitle: 'Intelligence that anticipates.',
      description: 'AI-suggested coverage mix based on client profiles, market trends, and historical success patterns.',
      features: ['Lead Scoring', 'Risk Assessment', 'Market Trends', 'Success Patterns'],
      color: '#00D67F',
    },
  ];

  return (
    <section id="solution" className="section-auto">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-bottom pointer-events-none" />

      <div className="container-lg relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`reveal text-center mb-20 ${headerVisible ? 'visible' : ''}`}
        >
          <div className="badge mb-6">The Solution</div>
          <h2 className="text-display mb-6">
            Three pillars of
            <br />
            <span className="text-gradient">intelligence.</span>
          </h2>
        </div>

        {/* Feature Cards */}
        <div
          ref={cardsRef}
          className={`reveal grid-3 ${cardsVisible ? 'visible' : ''}`}
        >
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            const isActive = activeCard === pillar.id;

            return (
              <div
                key={pillar.id}
                className={`
                  card group cursor-pointer
                  ${isActive ? 'card-highlight' : ''}
                `}
                style={{
                  transitionDelay: `${index * 0.1}s`,
                }}
                onMouseEnter={() => setActiveCard(pillar.id)}
                onMouseLeave={() => setActiveCard(null)}
              >
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${pillar.color}15` }}
                >
                  <Icon size={28} style={{ color: pillar.color }} />
                </div>

                {/* Content */}
                <h3 className="text-title mb-2 text-white group-hover:text-primary transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-body text-muted mb-6">
                  {pillar.subtitle}
                </p>

                {/* Expanded description on hover */}
                <div
                  className={`
                    overflow-hidden transition-all duration-300
                    ${isActive ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}
                  `}
                >
                  <p className="text-sm text-gray-400 mb-4">
                    {pillar.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {pillar.features.map((feature, i) => (
                      <span
                        key={i}
                        className="text-xs px-3 py-1 rounded-full bg-white/5 text-gray-400"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Learn more link */}
                <div
                  className={`
                    flex items-center gap-2 mt-4 text-sm font-medium transition-all duration-300
                    ${isActive ? 'text-primary' : 'text-gray-500'}
                  `}
                >
                  <span>Learn more</span>
                  <ArrowRight
                    size={14}
                    className={`transition-transform duration-300 ${isActive ? 'translate-x-1' : ''}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
