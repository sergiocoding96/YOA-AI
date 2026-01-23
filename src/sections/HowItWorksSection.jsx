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
          shadow: 'shadow-[0_0_40px_rgba(0,123,95,0.4)]'
        };
      case 'primary':
        return {
          bg: 'bg-primary-bright/20',
          text: 'text-primary-bright',
          shadow: 'shadow-[0_0_40px_rgba(132,189,0,0.4)]'
        };
      case 'accent':
        return {
          bg: 'bg-accent/20',
          text: 'text-accent',
          shadow: 'shadow-[0_0_40px_rgba(0,214,127,0.4)]'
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
    <section id="how-it-works" className="relative py-28 sm:py-36 md:py-44 lg:py-52 overflow-hidden">
      <div className="w-full max-w-6xl mx-auto px-8 sm:px-12 lg:px-16">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-20 sm:mb-24 md:mb-28 lg:mb-32">
          <span className="inline-block px-6 py-2.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-sm font-medium mb-8 sm:mb-10 text-neutral-400">
            The Process
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
            How <span className="gradient-text">Aegis</span> Works
          </h2>
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting Line */}
          <div
            className="absolute left-10 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px hidden md:block"
            style={{
              background: 'linear-gradient(to bottom, #007B5F, #84BD00, #00D67F)'
            }}
          />

          {/* Mobile Line */}
          <div
            className="absolute left-7 top-10 bottom-10 w-px md:hidden"
            style={{
              background: 'linear-gradient(to bottom, #007B5F, #84BD00, #00D67F)'
            }}
          />

          {/* Steps */}
          <div className="space-y-16 md:space-y-24 lg:space-y-28">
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
                      relative flex items-start gap-10 lg:gap-14
                      ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}
                    `}
                  >
                    {/* Icon */}
                    <div
                      className={`
                        relative z-10 w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-2xl flex items-center justify-center shrink-0
                        ${colors.bg} ${colors.shadow}
                      `}
                    >
                      <StepIcon className={`w-8 h-8 md:w-10 md:h-10 lg:w-11 lg:h-11 ${colors.text}`} />
                    </div>

                    {/* Content Card */}
                    <GlassCard
                      className={`
                        flex-1
                        ${isEven ? 'md:mr-auto md:ml-0' : 'md:ml-auto md:mr-0'}
                        md:max-w-xl
                      `}
                      padding="spacious"
                    >
                      <div className={`text-sm sm:text-base font-medium mb-4 ${colors.text}`}>
                        Step {i + 1}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-white">{step.title}</h3>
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
