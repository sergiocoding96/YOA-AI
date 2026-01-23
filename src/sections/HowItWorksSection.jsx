import React from 'react';
import { Layers, Cpu, Rocket } from 'lucide-react';
import { GlassCard, AnimatedSection } from '../components';

/**
 * How It Works Section Component
 * Timeline showing Ingestion → Augmentation → Generation
 */
const HowItWorksSection = () => {
  const steps = [
    {
      icon: Layers,
      title: 'Ingestion',
      desc: 'We absorb your policies, documents, and institutional knowledge into the Aegis brain.',
      color: 'secondary' // #007B5F
    },
    {
      icon: Cpu,
      title: 'Augmentation',
      desc: 'AI models are fine-tuned on your data, learning your voice, your standards, your edge.',
      color: 'primary' // #84BD00
    },
    {
      icon: Rocket,
      title: 'Generation',
      desc: 'Deploy intelligent assistants that draft, analyze, and recommend — at superhuman speed.',
      color: 'accent' // #00D67F
    }
  ];

  const getColorClasses = (color) => {
    switch (color) {
      case 'secondary':
        return {
          bg: 'bg-secondary/20',
          text: 'text-secondary',
          shadow: 'shadow-[0_0_30px_rgba(0,123,95,0.5)]'
        };
      case 'primary':
        return {
          bg: 'bg-primary-bright/20',
          text: 'text-primary-bright',
          shadow: 'shadow-[0_0_30px_rgba(132,189,0,0.5)]'
        };
      case 'accent':
        return {
          bg: 'bg-accent/20',
          text: 'text-accent',
          shadow: 'shadow-[0_0_30px_rgba(0,214,127,0.5)]'
        };
      default:
        return {
          bg: 'bg-white/10',
          text: 'text-white',
          shadow: ''
        };
    }
  };

  return (
    <section id="how-it-works" className="relative py-20 sm:py-28 md:py-36 lg:py-40 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16 sm:mb-20 md:mb-24 lg:mb-28">
          <span className="inline-block px-5 py-2 rounded-full bg-white/[0.05] border border-white/[0.1] text-sm font-medium mb-6 sm:mb-8 text-neutral-400">
            The Process
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 px-2">
            How <span className="gradient-text">Aegis</span> Works
          </h2>
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting Line */}
          <div
            className="absolute left-8 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px hidden md:block"
            style={{
              background: 'linear-gradient(to bottom, #007B5F, #84BD00, #00D67F)'
            }}
          />

          {/* Mobile Line */}
          <div
            className="absolute left-6 top-8 bottom-8 w-px md:hidden"
            style={{
              background: 'linear-gradient(to bottom, #007B5F, #84BD00, #00D67F)'
            }}
          />

          {/* Steps */}
          <div className="space-y-10 md:space-y-16 lg:space-y-20">
            {steps.map((step, i) => {
              const colors = getColorClasses(step.color);
              const StepIcon = step.icon;
              const isEven = i % 2 === 0;

              return (
                <AnimatedSection
                  key={i}
                  delay={0.2 + i * 0.15}
                  direction={isEven ? 'left' : 'right'}
                >
                  <div
                    className={`
                      relative flex items-start gap-8 lg:gap-10
                      ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}
                    `}
                  >
                    {/* Icon */}
                    <div
                      className={`
                        relative z-10 w-14 h-14 md:w-18 md:h-18 lg:w-20 lg:h-20 rounded-2xl flex items-center justify-center shrink-0
                        ${colors.bg} ${colors.shadow}
                      `}
                    >
                      <StepIcon className={`w-7 h-7 md:w-8 md:h-8 lg:w-9 lg:h-9 ${colors.text}`} />
                    </div>

                    {/* Content Card */}
                    <GlassCard
                      className={`
                        flex-1
                        ${isEven ? 'md:mr-auto md:ml-0' : 'md:ml-auto md:mr-0'}
                        md:max-w-lg
                      `}
                    >
                      <div className={`text-sm sm:text-base font-medium mb-3 ${colors.text}`}>
                        Step {i + 1}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold mb-3 text-white">{step.title}</h3>
                      <p className="text-base sm:text-lg text-neutral-400 leading-relaxed">{step.desc}</p>
                    </GlassCard>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
