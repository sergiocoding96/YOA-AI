import React, { useEffect, useState } from 'react';
import { Navigation } from '../components';
import { useScrollProgress } from '../hooks';
import {
  HeroSection,
  ProblemSection,
  SolutionSection,
  MetricsSection,
  PricingSection,
  CTASection,
  Footer
} from '../sections';

/**
 * HomePage - V3 Apple-inspired design
 * Clean, minimal layout with scroll-triggered animations
 */
const HomePage = () => {
  const scrollProgress = useScrollProgress();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Scroll Progress Bar */}
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
      />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <MetricsSection />
        <PricingSection />
        <CTASection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`
          fixed bottom-8 right-8 z-50
          w-12 h-12 rounded-full
          bg-white/5 border border-white/10
          flex items-center justify-center
          text-white hover:text-primary hover:border-primary/30
          transition-all duration-300
          ${showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}
        `}
        aria-label="Back to top"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </button>
    </div>
  );
};

export default HomePage;
