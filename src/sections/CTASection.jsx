import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../hooks';

/**
 * CTA Section - Apple-inspired closing call to action
 * Full-width with subtle gradient background
 */
const CTASection = () => {
  const [contentRef, contentVisible] = useScrollReveal();

  const handleApprove = () => {
    window.open('mailto:hello@pedicelmarketing.com?subject=Aegis%20Intelligence%20Approval', '_blank');
  };

  const handleSchedule = () => {
    window.open('mailto:hello@pedicelmarketing.com?subject=Schedule%20Aegis%20Deep%20Dive', '_blank');
  };

  return (
    <section id="cta" className="section-full relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(132, 189, 0, 0.1) 0%, transparent 50%)',
        }}
      />

      {/* Floating orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full animate-float"
        style={{
          background: 'radial-gradient(circle, rgba(132, 189, 0, 0.05) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full animate-float"
        style={{
          background: 'radial-gradient(circle, rgba(0, 214, 127, 0.05) 0%, transparent 70%)',
          filter: 'blur(60px)',
          animationDelay: '-3s',
        }}
      />

      <div
        ref={contentRef}
        className={`reveal container-md text-center relative z-10 ${contentVisible ? 'visible' : ''}`}
      >
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-8">
          <Sparkles size={32} className="text-primary" />
        </div>

        {/* Headline */}
        <h2 className="text-display mb-6">
          Ready to transform
          <br />
          <span className="text-gradient">your brokerage?</span>
        </h2>

        {/* Subtitle */}
        <p className="text-body-lg text-muted max-w-lg mx-auto mb-12">
          Join forward-thinking insurance brokers who are scaling their operations
          with AI-powered intelligence.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={handleApprove} className="btn-primary text-lg py-4 px-8">
            Start Your Free Trial
            <ArrowRight size={20} />
          </button>
          <button onClick={handleSchedule} className="btn-secondary text-lg py-4 px-8">
            Schedule a Demo
          </button>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 pt-8 border-t border-white/5">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span>14-day free trial</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
