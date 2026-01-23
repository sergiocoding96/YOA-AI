import React from 'react';
import { Sparkles, ChevronDown } from 'lucide-react';
import { WingedYOALogo, GlowButton, Particles, AnimatedSection } from '../components';

/**
 * Hero Section Component
 * Full-screen landing with animated logo and call to action
 */
const HeroSection = () => {
  const scrollToNext = () => {
    const nextSection = document.getElementById('bottleneck');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 pb-24 overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 gradient-bg" />

      {/* Background Glow Orbs - Hidden on mobile for performance */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ clipPath: 'inset(0)' }}>
        <Particles />
        <div
          className="bg-orb bg-orb-primary absolute top-0 left-0 w-64 sm:w-96 md:w-[500px] h-64 sm:h-96 md:h-[500px] hidden sm:block"
          style={{ transform: 'translate(-30%, -30%)' }}
        />
        <div
          className="bg-orb bg-orb-secondary absolute top-1/3 right-0 w-48 sm:w-80 md:w-[400px] h-48 sm:h-80 md:h-[400px] hidden sm:block"
          style={{ transform: 'translateX(30%)', animationDelay: '-5s' }}
        />
        <div
          className="bg-orb bg-orb-accent absolute bottom-0 left-1/4 w-40 sm:w-64 md:w-[300px] h-40 sm:h-64 md:h-[300px] hidden sm:block"
          style={{ transform: 'translateY(30%)', animationDelay: '-10s' }}
        />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center z-10">
        {/* Winged YOA Logo */}
        <AnimatedSection direction="none" duration={0.8}>
          <WingedYOALogo className="w-full max-w-lg mx-auto h-auto mb-10 sm:mb-12" />
        </AnimatedSection>

        {/* Badge */}
        <AnimatedSection delay={0.2}>
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/[0.05] border border-white/[0.1] backdrop-blur-xl mb-10 sm:mb-12">
            <Sparkles className="w-5 h-5 text-primary-bright" />
            <span className="text-sm sm:text-base text-neutral-400">Powered by Aegis Intelligence</span>
          </div>
        </AnimatedSection>

        {/* Main Headline */}
        <AnimatedSection delay={0.4}>
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 sm:mb-8 leading-[1.1] tracking-tight px-2">
            Brokering, but with{' '}
            <span className="gradient-text">superpowers</span>
          </h1>
        </AnimatedSection>

        {/* Subheadline */}
        <AnimatedSection delay={0.6}>
          <p className="text-lg sm:text-xl md:text-2xl max-w-4xl mx-auto mb-10 sm:mb-14 leading-relaxed text-neutral-400 px-2">
            The <span className="text-white font-medium">Aegis Intelligence Knowledge Bank</span>. A custom-trained AI engine
            designed to automate proposals, analyze leads, and double claim capacity.
          </p>
        </AnimatedSection>

        {/* CTA Button */}
        <AnimatedSection delay={0.8}>
          <GlowButton onClick={scrollToNext}>
            Experience the Future
            <Sparkles className="w-5 h-5" />
          </GlowButton>
        </AnimatedSection>

        {/* Scroll Indicator */}
        <div className="mt-16 sm:mt-20 flex flex-col items-center gap-3">
          <span className="text-xs sm:text-sm uppercase tracking-widest text-neutral-400">Scroll</span>
          <button
            onClick={scrollToNext}
            className="text-primary-bright animate-bounce focus:outline-none"
            aria-label="Scroll to next section"
          >
            <ChevronDown className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
