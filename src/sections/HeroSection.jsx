import React, { useEffect, useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks';

/**
 * Hero Section - Apple-inspired full-screen landing
 * Clean typography, subtle animations, and clear hierarchy
 */
const HeroSection = () => {
  const [logoRef, logoVisible] = useScrollReveal({ threshold: 0.1 });
  const [headlineRef, headlineVisible] = useScrollReveal({ threshold: 0.1 });
  const [subtitleRef, subtitleVisible] = useScrollReveal({ threshold: 0.1 });
  const [ctaRef, ctaVisible] = useScrollReveal({ threshold: 0.1 });

  const scrollToNext = () => {
    const nextSection = document.getElementById('problem');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="section-full relative overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-radial opacity-50" />

      {/* Floating accent orb */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full animate-float"
        style={{
          background: 'radial-gradient(circle, rgba(132, 189, 0, 0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="container-md text-center relative z-10">
        {/* Brand Badge */}
        <div
          ref={logoRef}
          className={`reveal ${logoVisible ? 'visible' : ''}`}
        >
          <div className="inline-flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <span className="text-primary font-bold text-xl">Y</span>
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold text-white">YOA Insurance Brokers</div>
              <div className="text-xs text-gray-500">Powered by Aegis Intelligence</div>
            </div>
          </div>
        </div>

        {/* Main Headline */}
        <div
          ref={headlineRef}
          className={`reveal reveal-delay-1 ${headlineVisible ? 'visible' : ''}`}
        >
          <h1 className="text-hero mb-6">
            Brokering,
            <br />
            <span className="text-gradient">but with superpowers.</span>
          </h1>
        </div>

        {/* Subtitle */}
        <div
          ref={subtitleRef}
          className={`reveal reveal-delay-2 ${subtitleVisible ? 'visible' : ''}`}
        >
          <p className="text-body-lg text-muted max-w-xl mx-auto mb-12">
            The Aegis Intelligence Knowledge Bank. A custom-trained AI engine
            that doubles your claim capacity without adding headcount.
          </p>
        </div>

        {/* CTA Buttons */}
        <div
          ref={ctaRef}
          className={`reveal reveal-delay-3 ${ctaVisible ? 'visible' : ''} flex flex-col sm:flex-row items-center justify-center gap-4`}
        >
          <button
            onClick={scrollToNext}
            className="btn-primary"
          >
            See How It Works
            <ArrowRight size={18} />
          </button>
          <button
            onClick={() => document.getElementById('metrics')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary"
          >
            View Results
          </button>
        </div>

        {/* Key Metric Highlight */}
        <div className={`reveal reveal-delay-4 ${ctaVisible ? 'visible' : ''} mt-20`}>
          <div className="inline-flex items-center gap-8 py-6 px-8 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">210+</div>
              <div className="text-xs text-gray-500 mt-1">Claims/Month</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="text-center">
              <div className="text-3xl font-bold text-white">30min</div>
              <div className="text-xs text-gray-500 mt-1">Proposal Time</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="text-center">
              <div className="text-3xl font-bold text-white">24/7</div>
              <div className="text-xs text-gray-500 mt-1">Availability</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-primary transition-colors"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown size={20} className="animate-bounce" />
      </button>
    </section>
  );
};

export default HeroSection;
