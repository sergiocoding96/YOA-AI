import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Navigation,
  ScrollProgress,
  BackToTop,
  Particles
} from '../components';
import {
  HeroSection,
  BottleneckSection,
  TransformationSection,
  ThreePillarsSection,
  ROISection,
  WorkflowsSection,
  PricingSection,
  HowItWorksSection,
  CTASection,
  Footer
} from '../sections';

/**
 * HomePage Component
 * Main landing page assembling all sections
 */
const HomePage = () => {
  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'bottleneck', label: 'Problem' },
    { id: 'transformation', label: 'Results' },
    { id: 'pillars', label: 'Solution' },
    { id: 'roi', label: 'ROI' },
    { id: 'workflows', label: 'Workflows' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'how-it-works', label: 'Process' },
    { id: 'cta', label: 'Get Started' }
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-background text-white"
      >
        {/* Background Elements */}
        <Particles />

        {/* Fixed Navigation */}
        <ScrollProgress />
        <Navigation navItems={navItems} />

        {/* Main Content */}
        <main>
          <HeroSection />
          <BottleneckSection />
          <TransformationSection />
          <ThreePillarsSection />
          <ROISection />
          <WorkflowsSection />
          <PricingSection />
          <HowItWorksSection />
          <CTASection />
        </main>

        {/* Footer */}
        <Footer />

        {/* Back to Top Button */}
        <BackToTop />
      </motion.div>
    </AnimatePresence>
  );
};

export default HomePage;
