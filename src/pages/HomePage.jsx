import { useEffect, useRef, useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ChevronDown,
  Database,
  FileText,
  Brain,
  ArrowRight,
  Check,
  Zap,
  Clock,
  TrendingUp,
  Shield,
  Users,
  Play,
  Menu,
  X
} from 'lucide-react';

// Scroll-triggered reveal hook
const useScrollReveal = (threshold = 0.1) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
};

// Animated counter component
const AnimatedNumber = ({ value, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [ref, isVisible] = useScrollReveal();

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const end = parseInt(value);
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, value, duration]);

  return (
    <span ref={ref} className="metric-value">
      {count}{suffix}
    </span>
  );
};

// Navigation Component
const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Problem', href: '#problem' },
    { label: 'Solution', href: '#solution' },
    { label: 'Results', href: '#results' },
    { label: 'Features', href: '#features' },
  ];

  return (
    <nav className={`nav-fixed ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="container flex items-center justify-between">
        <a href="#" className="text-xl font-bold text-gradient">
          YOA Aegis
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary ml-4">
            Get Started
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-white"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface border-t border-border"
          >
            <div className="container py-4 flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="nav-link py-3"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a href="#contact" className="btn btn-primary mt-2">
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// Scroll Progress
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX: scrollYProgress }}
    />
  );
};

// Hero Section - Full screen, dramatic entrance
const HeroSection = () => {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const y = useTransform(scrollY, [0, 400], [0, 100]);

  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-radial">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="glow-orb glow-orb-primary w-[600px] h-[600px] -top-48 -left-48" />
      <div className="glow-orb glow-orb-secondary w-[400px] h-[400px] top-1/3 -right-32" style={{ animationDelay: '-2s' }} />
      <div className="glow-orb glow-orb-accent w-[300px] h-[300px] bottom-0 left-1/4" style={{ animationDelay: '-4s' }} />

      <motion.div style={{ opacity, y }} className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-neutral">AI-Powered Insurance Intelligence</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-[0.95]"
          >
            Brokering with{' '}
            <span className="text-gradient">superpowers</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Transform your insurance operations. From 100 to 210+ claims per month
            without adding headcount.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a href="#solution" className="btn btn-primary">
              Explore Aegis
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#results" className="btn btn-ghost">
              <Play className="w-5 h-5" />
              See Results
            </a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-20"
          >
            <a href="#problem" className="inline-flex flex-col items-center gap-2 text-text-muted hover:text-white transition-colors">
              <span className="text-xs uppercase tracking-widest">Scroll</span>
              <ChevronDown className="w-5 h-5 animate-bounce" />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

// Problem Section - Storytelling approach
const ProblemSection = () => {
  const [ref, isVisible] = useScrollReveal();

  const problems = [
    { icon: Clock, text: "2+ days to generate a single proposal" },
    { icon: Users, text: "Knowledge trapped in individual employees" },
    { icon: TrendingUp, text: "Can't scale without proportional hiring" },
  ];

  return (
    <section id="problem" className="bg-surface">
      <div ref={ref} className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text */}
          <div className={`reveal ${isVisible ? 'visible' : ''}`}>
            <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
              The Challenge
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Your expertise is your
              <span className="text-gradient"> bottleneck</span>
            </h2>
            <p className="text-xl text-text-secondary mb-8 leading-relaxed">
              Insurance brokerages have decades of institutional knowledge locked
              in documents, emails, and experienced staff. When clients need answers,
              the clock starts ticking.
            </p>

            {/* Problem List */}
            <div className="space-y-4">
              {problems.map((problem, i) => (
                <div
                  key={i}
                  className={`reveal delay-${i + 1} ${isVisible ? 'visible' : ''} flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5`}
                >
                  <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center flex-shrink-0">
                    <problem.icon className="w-6 h-6 text-red-400" />
                  </div>
                  <span className="text-lg">{problem.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Visual */}
          <div className={`reveal-scale delay-2 ${isVisible ? 'visible' : ''}`}>
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -inset-4 bg-gradient-to-r from-red-500/10 via-transparent to-orange-500/10 rounded-3xl blur-3xl" />

              <div className="glass-card p-8 relative">
                <div className="text-center">
                  <div className="text-8xl font-bold text-red-400 mb-4">100</div>
                  <div className="text-xl text-text-secondary mb-2">Claims per month</div>
                  <div className="text-sm text-text-muted">Current capacity ceiling</div>
                </div>

                <div className="mt-8 pt-8 border-t border-white/10">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-orange-400">2 days</div>
                      <div className="text-sm text-text-muted">Per proposal</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-orange-400">Hours</div>
                      <div className="text-sm text-text-muted">Query response</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Solution Section - Three Pillars
const SolutionSection = () => {
  const [ref, isVisible] = useScrollReveal();
  const [activeCard, setActiveCard] = useState(null);

  const pillars = [
    {
      icon: Database,
      title: 'Knowledge Bank',
      subtitle: 'Sovereign Intelligence',
      description: 'Your proprietary data, policies, and expertise unified in an AI-accessible library. Instant recall, zero friction.',
      features: ['Policy documents', 'Historical claims', 'Expert knowledge', 'Client profiles'],
      color: 'secondary'
    },
    {
      icon: FileText,
      title: 'Proposal Engine',
      subtitle: 'Automated Excellence',
      description: 'Bespoke, client-tailored proposals generated in minutes. Every document carries your voice, backed by AI precision.',
      features: ['Custom templates', 'Brand consistency', 'Auto-population', 'Version control'],
      color: 'primary'
    },
    {
      icon: Brain,
      title: 'Predictive Analytics',
      subtitle: 'Future-Ready',
      description: 'AI-suggested coverage mix based on client profiles, market trends, and historical success patterns.',
      features: ['Risk assessment', 'Coverage optimization', 'Market trends', 'Success patterns'],
      color: 'accent'
    }
  ];

  const getColor = (color) => {
    switch(color) {
      case 'secondary': return { bg: 'bg-secondary/10', text: 'text-secondary', glow: 'rgba(0, 123, 95, 0.3)' };
      case 'primary': return { bg: 'bg-primary/10', text: 'text-primary', glow: 'rgba(132, 189, 0, 0.3)' };
      case 'accent': return { bg: 'bg-accent/10', text: 'text-accent', glow: 'rgba(0, 214, 127, 0.3)' };
      default: return { bg: 'bg-white/10', text: 'text-white', glow: 'rgba(255, 255, 255, 0.1)' };
    }
  };

  return (
    <section id="solution" className="bg-background bg-gradient-mesh">
      <div ref={ref} className="container">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
            The Solution
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Three pillars of
            <span className="text-gradient"> intelligence</span>
          </h2>
          <p className="text-xl text-text-secondary">
            Aegis transforms your institutional knowledge into a 24/7 AI-powered
            asset that handles the heavy lifting.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, i) => {
            const colors = getColor(pillar.color);
            const Icon = pillar.icon;

            return (
              <div
                key={i}
                className={`reveal delay-${i + 1} ${isVisible ? 'visible' : ''}`}
                onMouseEnter={() => setActiveCard(i)}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div
                  className="glass-card glass-card-interactive h-full p-8 border-glow"
                  style={{
                    boxShadow: activeCard === i ? `0 20px 60px ${colors.glow}` : undefined
                  }}
                >
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl ${colors.bg} flex items-center justify-center mb-6 transition-transform duration-300 ${activeCard === i ? 'scale-110' : ''}`}>
                    <Icon className={`w-8 h-8 ${colors.text}`} />
                  </div>

                  {/* Content */}
                  <div className={`text-xs font-medium ${colors.text} uppercase tracking-wider mb-2`}>
                    {pillar.subtitle}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{pillar.title}</h3>
                  <p className="text-text-secondary mb-6 leading-relaxed">
                    {pillar.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {pillar.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-text-secondary">
                        <Check className={`w-4 h-4 ${colors.text}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Results Section - Dramatic metrics
const ResultsSection = () => {
  const [ref, isVisible] = useScrollReveal();

  const metrics = [
    { value: 210, suffix: '+', label: 'Claims/Month', description: 'More than double capacity' },
    { value: 30, suffix: 'min', label: 'Proposal Time', description: 'Down from 2 days' },
    { value: 80, suffix: '%', label: 'Faster Queries', description: 'Instant knowledge access' },
    { value: 24, suffix: '/7', label: 'Availability', description: 'Always-on intelligence' },
  ];

  return (
    <section id="results" className="bg-surface relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-radial opacity-50" />

      <div ref={ref} className="container relative z-10">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
            The Results
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Numbers that
            <span className="text-gradient"> speak</span>
          </h2>
          <p className="text-xl text-text-secondary">
            Real transformation, measurable impact. See what Aegis Intelligence
            delivers for YOA Insurance Brokers.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
          {metrics.map((metric, i) => (
            <div
              key={i}
              className={`reveal delay-${i + 1} ${isVisible ? 'visible' : ''} glass-card p-8 text-center`}
            >
              <AnimatedNumber value={metric.value} suffix={metric.suffix} />
              <div className="metric-label">{metric.label}</div>
              <div className="text-sm text-text-muted mt-2">{metric.description}</div>
            </div>
          ))}
        </div>

        {/* Before/After Comparison */}
        <div className={`reveal delay-4 ${isVisible ? 'visible' : ''}`}>
          <div className="glass-card p-8 lg:p-12">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {/* Before */}
              <div className="text-center p-6 rounded-2xl bg-red-500/5 border border-red-500/10">
                <div className="text-sm font-medium text-red-400 uppercase tracking-wider mb-4">Before Aegis</div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-text-secondary">Claims Capacity</span>
                    <span className="font-bold">100/month</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-text-secondary">Proposal Time</span>
                    <span className="font-bold">2 days</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-text-secondary">Query Response</span>
                    <span className="font-bold">Hours</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-text-secondary">Availability</span>
                    <span className="font-bold">Business hours</span>
                  </div>
                </div>
              </div>

              {/* After */}
              <div className="text-center p-6 rounded-2xl bg-primary/5 border border-primary/10">
                <div className="text-sm font-medium text-primary uppercase tracking-wider mb-4">With Aegis</div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-text-secondary">Claims Capacity</span>
                    <span className="font-bold text-primary">210+/month</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-text-secondary">Proposal Time</span>
                    <span className="font-bold text-primary">30 minutes</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-white/5">
                    <span className="text-text-secondary">Query Response</span>
                    <span className="font-bold text-primary">Seconds</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-text-secondary">Availability</span>
                    <span className="font-bold text-primary">24/7</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Features Section - Interactive cards with details
const FeaturesSection = () => {
  const [ref, isVisible] = useScrollReveal();
  const [expandedFeature, setExpandedFeature] = useState(null);

  const features = [
    {
      icon: Zap,
      title: 'Instant Answers',
      description: 'Query your entire knowledge base in natural language. Get accurate answers in seconds, not hours.',
      details: 'Powered by advanced AI trained specifically on insurance terminology and your proprietary documents.'
    },
    {
      icon: Shield,
      title: 'Secure & Sovereign',
      description: 'Your data stays yours. Enterprise-grade security with full data sovereignty.',
      details: 'SOC 2 compliant infrastructure with end-to-end encryption and role-based access control.'
    },
    {
      icon: Users,
      title: 'Team Multiplier',
      description: 'Empower every team member with expert-level knowledge access.',
      details: 'New hires become productive faster. Experienced staff focus on high-value activities.'
    },
    {
      icon: TrendingUp,
      title: 'Continuous Learning',
      description: 'The system learns from every interaction, getting smarter over time.',
      details: 'Feedback loops ensure the AI adapts to your specific terminology and processes.'
    }
  ];

  return (
    <section id="features" className="auto-height bg-background py-24 lg:py-32">
      <div ref={ref} className="container">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 reveal ${isVisible ? 'visible' : ''}`}>
          <span className="text-sm font-medium text-primary uppercase tracking-wider mb-4 block">
            Why Aegis
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Built for
            <span className="text-gradient"> insurance</span>
          </h2>
          <p className="text-xl text-text-secondary">
            Not a generic AI tool. Purpose-built for insurance brokerage operations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            const isExpanded = expandedFeature === i;

            return (
              <div
                key={i}
                className={`reveal delay-${i + 1} ${isVisible ? 'visible' : ''}`}
              >
                <div
                  className="glass-card glass-card-interactive p-6 lg:p-8 cursor-pointer"
                  onClick={() => setExpandedFeature(isExpanded ? null : i)}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                      <p className="text-text-secondary leading-relaxed">
                        {feature.description}
                      </p>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="mt-4 pt-4 border-t border-white/10"
                          >
                            <p className="text-sm text-text-muted leading-relaxed">
                              {feature.details}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-text-muted transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// CTA Section - Final call to action
const CTASection = () => {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="contact" className="auto-height bg-surface py-24 lg:py-32 relative overflow-hidden">
      {/* Background effects */}
      <div className="glow-orb glow-orb-primary w-[500px] h-[500px] top-0 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div ref={ref} className="container relative z-10">
        <div className={`max-w-3xl mx-auto text-center reveal ${isVisible ? 'visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Ready to
            <span className="text-gradient"> transform?</span>
          </h2>
          <p className="text-xl text-text-secondary mb-12 leading-relaxed">
            Join the future of insurance brokerage. Let Aegis Intelligence
            handle the heavy lifting while you focus on what matters most.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="mailto:contact@yoa.com" className="btn btn-primary text-lg px-8 py-4">
              Schedule a Demo
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#solution" className="btn btn-ghost text-lg px-8 py-4">
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-gradient font-bold text-xl">YOA Aegis Intelligence</div>
          <div className="text-text-muted text-sm">
            {new Date().getFullYear()} YOA Insurance Brokers. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main HomePage Component
const HomePage = () => {
  return (
    <div className="min-h-screen bg-background text-white">
      <ScrollProgress />
      <Navigation />

      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <ResultsSection />
        <FeaturesSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
