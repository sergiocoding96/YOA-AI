import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Scale,
  MessageCircle,
  ShieldAlert,
  TrendingUp,
  FileSearch,
  BarChart3,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Calendar,
  Target
} from 'lucide-react';
import {
  Navigation,
  ScrollProgress,
  BackToTop,
  Particles,
  GlassCard,
  GlowButton,
  AnimatedSection,
  YOALogo
} from '../components';
import { opportunities, phaseDescriptions, totalPotentialValue } from '../data/opportunities';

/**
 * OpportunitiesPage Component
 * Dedicated page showcasing future AI solutions for Phase 2-4
 */

const iconMap = {
  Scale,
  MessageCircle,
  ShieldAlert,
  TrendingUp,
  FileSearch,
  BarChart3
};

const getPhaseColor = (phase) => {
  switch (phase) {
    case 2:
      return {
        bg: 'bg-secondary/20',
        border: 'border-secondary/30',
        text: 'text-secondary',
        badge: 'bg-secondary text-white'
      };
    case 3:
      return {
        bg: 'bg-primary-bright/20',
        border: 'border-primary-bright/30',
        text: 'text-primary-bright',
        badge: 'bg-primary-bright text-black'
      };
    case 4:
      return {
        bg: 'bg-accent/20',
        border: 'border-accent/30',
        text: 'text-accent',
        badge: 'bg-accent text-black'
      };
    default:
      return {
        bg: 'bg-white/10',
        border: 'border-white/10',
        text: 'text-white',
        badge: 'bg-white/20 text-white'
      };
  }
};

const OpportunityCard = ({ opportunity, index }) => {
  const [expanded, setExpanded] = useState(false);
  const Icon = iconMap[opportunity.icon];
  const colors = getPhaseColor(opportunity.phase);

  return (
    <AnimatedSection delay={0.1 + index * 0.1}>
      <GlassCard
        hover={false}
        className={`relative overflow-hidden transition-all duration-500 ${
          expanded ? 'ring-2 ring-primary-bright/50' : ''
        }`}
      >
        {/* Phase Badge */}
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${colors.badge}`}>
          Phase {opportunity.phase}
        </div>

        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${colors.bg}`}>
            {Icon && <Icon className={`w-7 h-7 ${colors.text}`} />}
          </div>
          <div className="flex-1 pr-16">
            <h3 className="text-xl font-bold text-white mb-1">{opportunity.title}</h3>
            <p className="text-sm text-neutral-400">{opportunity.description}</p>
          </div>
        </div>

        {/* Impact Metrics */}
        <div className="flex flex-wrap gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Target className={`w-4 h-4 ${colors.text}`} />
            <span className="text-sm font-medium text-white">{opportunity.impact}</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary-bright" />
            <span className="text-sm font-medium text-primary-bright">{opportunity.potentialValue}</span>
          </div>
        </div>

        {/* Expand/Collapse Button */}
        <button
          onClick={() => setExpanded(!expanded)}
          className={`w-full py-3 rounded-lg border transition-all duration-300 flex items-center justify-center gap-2 ${colors.border} ${colors.text} hover:${colors.bg}`}
        >
          {expanded ? (
            <>
              <span className="text-sm font-medium">Show Less</span>
              <ChevronUp className="w-4 h-4" />
            </>
          ) : (
            <>
              <span className="text-sm font-medium">Deep Analysis</span>
              <ChevronDown className="w-4 h-4" />
            </>
          )}
        </button>

        {/* Expanded Content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-6 space-y-6">
                {/* Why Now Section */}
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                  <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary-bright" />
                    Why This Matters Now
                  </h4>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {opportunity.whyNow}
                  </p>
                </div>

                {/* Features */}
                <div>
                  <h4 className="text-sm font-semibold text-white mb-3">Key Features</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {opportunity.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-neutral-400">
                        <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${colors.text.replace('text-', 'bg-')}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Metrics Comparison */}
                <div>
                  <h4 className="text-sm font-semibold text-white mb-3">Expected Improvements</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(opportunity.metrics).map(([key, value], i) => {
                      const label = key
                        .replace(/([A-Z])/g, ' $1')
                        .replace(/^./, (str) => str.toUpperCase())
                        .replace('Current', 'Now: ')
                        .replace('Projected', 'After: ');
                      return (
                        <div
                          key={i}
                          className={`p-3 rounded-lg ${
                            key.includes('projected') || key.includes('Projected')
                              ? colors.bg
                              : 'bg-white/[0.03]'
                          }`}
                        >
                          <div className="text-xs text-neutral-500 mb-1">{label}</div>
                          <div className={`text-lg font-bold ${
                            key.includes('projected') || key.includes('Projected')
                              ? colors.text
                              : 'text-white'
                          }`}>
                            {value}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-2">
                  <button
                    onClick={() => window.open('mailto:hello@pedicelmarketing.com?subject=Request%20Demo%3A%20' + encodeURIComponent(opportunity.title), '_blank')}
                    className={`w-full py-3 rounded-lg font-medium transition-all duration-300 ${colors.badge} hover:opacity-90`}
                  >
                    Request Demo for {opportunity.title}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </GlassCard>
    </AnimatedSection>
  );
};

const OpportunitiesPage = () => {
  const navItems = [
    { id: 'intro', label: 'Overview' },
    { id: 'opportunities', label: 'Opportunities' },
    { id: 'roadmap', label: 'Roadmap' }
  ];

  // Group opportunities by phase
  const groupedOpportunities = opportunities.reduce((acc, opp) => {
    if (!acc[opp.phase]) {
      acc[opp.phase] = [];
    }
    acc[opp.phase].push(opp);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-background text-white">
      {/* Background Elements */}
      <Particles />

      {/* Fixed Navigation */}
      <ScrollProgress />
      <Navigation navItems={navItems} />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <section id="intro" className="relative min-h-[60vh] flex items-center justify-center py-16 sm:py-24 md:py-32 overflow-hidden">
          {/* Background Glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-96 md:w-[600px] lg:w-[800px] h-36 sm:h-48 md:h-[300px] lg:h-[400px] rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse, rgba(0,123,95,0.15) 0%, rgba(132,189,0,0.08) 50%, transparent 70%)',
              filter: 'blur(80px)'
            }}
          />

          <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Back Link */}
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Main Proposal</span>
            </Link>

            <AnimatedSection>
              <span className="inline-block px-4 py-1 rounded-full bg-primary-bright/10 border border-primary-bright/20 text-sm font-medium mb-6 text-primary-bright">
                Beyond Phase 1
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 px-2">
                Additional AI{' '}
                <span className="gradient-text">Opportunities</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-neutral-400 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
                Aegis Intelligence is just the beginning. Here's a roadmap of AI solutions
                that can transform every aspect of your insurance operations.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <GlassCard hover={false} className="inline-block w-full sm:w-auto">
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 px-4 sm:px-8">
                  <div className="text-center sm:text-left">
                    <div className="text-xs sm:text-sm text-neutral-400">Total Potential Value</div>
                    <div className="text-2xl sm:text-3xl font-bold gradient-text">{totalPotentialValue}</div>
                  </div>
                  <div className="w-full sm:w-px h-px sm:h-12 bg-white/10" />
                  <div className="text-center sm:text-left">
                    <div className="text-xs sm:text-sm text-neutral-400">Opportunities</div>
                    <div className="text-2xl sm:text-3xl font-bold text-white">{opportunities.length}</div>
                  </div>
                  <div className="w-full sm:w-px h-px sm:h-12 bg-white/10" />
                  <div className="text-center sm:text-left">
                    <div className="text-xs sm:text-sm text-neutral-400">Implementation Phases</div>
                    <div className="text-2xl sm:text-3xl font-bold text-accent">3</div>
                  </div>
                </div>
              </GlassCard>
            </AnimatedSection>
          </div>
        </section>

        {/* Opportunities Grid */}
        <section id="opportunities" className="relative py-12 sm:py-16 md:py-20 overflow-hidden">
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {Object.entries(groupedOpportunities).map(([phase, opps]) => (
              <div key={phase} className="mb-16">
                {/* Phase Header */}
                <AnimatedSection>
                  <div className="flex items-center gap-4 mb-8">
                    <div className={`px-4 py-2 rounded-lg ${getPhaseColor(parseInt(phase)).badge}`}>
                      <span className="font-bold">{phaseDescriptions[phase]?.name}</span>
                    </div>
                    <div className="flex-1 h-px bg-white/10" />
                    <span className="text-sm text-neutral-400">
                      {phaseDescriptions[phase]?.timeline}
                    </span>
                  </div>
                  <p className="text-neutral-400 mb-8 max-w-2xl">
                    {phaseDescriptions[phase]?.description}
                  </p>
                </AnimatedSection>

                {/* Opportunity Cards */}
                <div className="grid md:grid-cols-2 gap-6">
                  {opps.map((opp, i) => (
                    <OpportunityCard key={opp.id} opportunity={opp} index={i} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Roadmap Section */}
        <section id="roadmap" className="relative py-12 sm:py-16 md:py-20 overflow-hidden">
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 px-2">
                Implementation <span className="gradient-text">Roadmap</span>
              </h2>
              <p className="text-neutral-400">
                A phased approach to AI transformation
              </p>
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

              <div className="space-y-8">
                {/* Phase 1 - Current */}
                <AnimatedSection delay={0.1}>
                  <div className="flex items-center gap-4 md:justify-center">
                    <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center shadow-[0_0_30px_rgba(0,123,95,0.5)]">
                      <Sparkles className="w-8 h-8 text-secondary" />
                    </div>
                    <div className="md:text-center">
                      <div className="text-sm text-secondary font-medium">NOW</div>
                      <h3 className="text-xl font-bold">Phase 1: Aegis Intelligence</h3>
                      <p className="text-sm text-neutral-400">Knowledge Bank, Proposal Engine, Predictive Analytics</p>
                    </div>
                  </div>
                </AnimatedSection>

                {Object.entries(phaseDescriptions).map(([phase, info], i) => (
                  <AnimatedSection key={phase} delay={0.2 + i * 0.1}>
                    <div className="flex items-center gap-4 md:justify-center">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${getPhaseColor(parseInt(phase)).bg}`}>
                        <span className={`text-2xl font-bold ${getPhaseColor(parseInt(phase)).text}`}>
                          {phase}
                        </span>
                      </div>
                      <div className="md:text-center">
                        <div className={`text-sm font-medium ${getPhaseColor(parseInt(phase)).text}`}>
                          {info.timeline}
                        </div>
                        <h3 className="text-xl font-bold">{info.name}</h3>
                        <p className="text-sm text-neutral-400">{info.description}</p>
                      </div>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-12 sm:py-16 md:py-20 overflow-hidden">
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Background Glow */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 sm:w-80 md:w-[400px] lg:w-[500px] h-32 sm:h-40 md:h-[200px] lg:h-[250px] rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse, rgba(132,189,0,0.2) 0%, rgba(0,123,95,0.1) 50%, transparent 70%)',
                filter: 'blur(60px)'
              }}
            />

            <div className="relative z-10">
              <AnimatedSection>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 px-2">
                  Ready to explore these opportunities?
                </h2>
                <p className="text-base sm:text-lg text-neutral-400 mb-6 sm:mb-8 px-2">
                  Let's discuss how these AI solutions can fit into your growth strategy.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.2}>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <GlowButton
                    onClick={() => window.open('mailto:hello@pedicelmarketing.com?subject=AI%20Opportunities%20Discussion', '_blank')}
                  >
                    Schedule Strategy Call
                    <ArrowRight className="w-4 h-4" />
                  </GlowButton>
                  <Link to="/">
                    <GlowButton variant="secondary">
                      <ArrowLeft className="w-4 h-4" />
                      Back to Main Proposal
                    </GlowButton>
                  </Link>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative py-8 sm:py-10 md:py-12 border-t border-white/[0.05]">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <YOALogo className="h-10 w-auto" />
          <p className="text-sm text-zinc-500">
            Built by{' '}
            <a
              href="https://pedicelmarketing.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-medium hover:text-primary-bright transition-colors"
            >
              Pedicel Marketing
            </a>
          </p>
        </div>
      </footer>

      {/* Back to Top Button */}
      <BackToTop />
    </div>
  );
};

export default OpportunitiesPage;
