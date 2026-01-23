import React from 'react';
import { ArrowRight } from 'lucide-react';
import { GlowButton, AnimatedSection } from '../components';

/**
 * CTA Section Component
 * Final call-to-action with glow background effect
 */
const CTASection = () => {
  const handleApprove = () => {
    // In production, this would trigger a contact form or meeting scheduler
    window.open('mailto:hello@pedicelmarketing.com?subject=Aegis%20Intelligence%20Approval', '_blank');
  };

  const handleSchedule = () => {
    // In production, this would open a Calendly or similar scheduler
    window.open('mailto:hello@pedicelmarketing.com?subject=Schedule%20Aegis%20Deep%20Dive', '_blank');
  };

  return (
    <section id="cta" className="relative py-28 sm:py-36 md:py-44 lg:py-52 overflow-hidden">
      <div className="w-full max-w-5xl mx-auto px-8 sm:px-12 lg:px-16 text-center">
        {/* Background Glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 sm:w-[600px] md:w-[800px] h-48 sm:h-72 md:h-[400px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse, rgba(0,123,95,0.2) 0%, rgba(132,189,0,0.1) 50%, transparent 70%)',
            filter: 'blur(60px)'
          }}
        />

        <div className="relative z-10">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-10 sm:mb-12 leading-tight">
              Ready to scale beyond{' '}
              <span className="gradient-text">human limits</span>?
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="text-lg sm:text-xl md:text-2xl mb-14 sm:mb-16 md:mb-18 max-w-3xl mx-auto text-neutral-400 leading-relaxed">
              The future of insurance broking isn't about working harder. It's about working smarter, with AI as your co-pilot.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.4}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <GlowButton onClick={handleApprove}>
                Approve the Aegis Build
                <ArrowRight className="w-5 h-5" />
              </GlowButton>
              <GlowButton variant="secondary" onClick={handleSchedule}>
                Schedule Deep Dive
              </GlowButton>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
