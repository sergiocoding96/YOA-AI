import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { GlowButton } from '@/components/shared'
import { ChevronDown, ArrowRight } from 'lucide-react'

interface HeroSectionProps {
  onCtaClick?: () => void
}

export function HeroSection({ onCtaClick }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Parallax effects
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, 100])

  // Animation variants for staggered reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1] as const,
      },
    },
  }

  const highlightVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: 0.5,
        ease: [0.25, 0.1, 0.25, 1] as const,
      },
    },
  }

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Animated Gradient Mesh Background */}
      <motion.div className="absolute inset-0 -z-10" style={{ y: backgroundY }}>
        {/* Primary gradient orbs */}
        <div className="absolute inset-0">
          {/* Top-left orb */}
          <motion.div
            className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(0,123,95,0.3) 0%, transparent 70%)',
              filter: 'blur(80px)',
            }}
            animate={{
              x: [0, 50, 0],
              y: [0, 30, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Center-right orb */}
          <motion.div
            className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(132,189,0,0.25) 0%, transparent 70%)',
              filter: 'blur(100px)',
            }}
            animate={{
              x: [0, -40, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Bottom-center orb */}
          <motion.div
            className="absolute -bottom-[10%] left-[20%] w-[40%] h-[40%] rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(0,168,107,0.2) 0%, transparent 70%)',
              filter: 'blur(80px)',
            }}
            animate={{
              x: [0, 30, 0],
              y: [0, -40, 0],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(132,189,0,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(132,189,0,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Radial vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 0%, var(--background-dark) 80%)',
          }}
        />
      </motion.div>

      {/* Main Content */}
      <motion.div
        className="container relative z-10 text-center px-4 md:px-8 max-w-5xl mx-auto"
        style={{ opacity: textOpacity, y: textY }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Headline */}
        <motion.h1
          className="text-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-[1.1]"
          variants={itemVariants}
        >
          AI can transform your business.{' '}
          <motion.span className="block mt-2" variants={highlightVariants}>
            <span className="text-gradient">But only if your team actually uses it.</span>
          </motion.span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto mb-10 leading-relaxed"
          style={{ color: 'var(--yoa-cool-gray)' }}
          variants={itemVariants}
        >
          The companies winning with AI aren't just buying tools — they're building adoption into
          their DNA. <span className="text-white font-medium">We help you do both.</span>
        </motion.p>

        {/* CTA Button */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          variants={itemVariants}
        >
          <GlowButton
            size="lg"
            icon={<ArrowRight className="w-5 h-5" />}
            onClick={onCtaClick}
            data-testid="hero-cta-button"
          >
            See How We Do It
          </GlowButton>

          <GlowButton
            variant="secondary"
            size="lg"
            onClick={() => {
              const promiseSection = document.getElementById('promise')
              promiseSection?.scrollIntoView({ behavior: 'smooth' })
            }}
            data-testid="hero-secondary-button"
          >
            Learn More
          </GlowButton>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          className="mt-16 flex flex-wrap justify-center items-center gap-6 md:gap-10"
          variants={itemVariants}
        >
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: 'var(--yoa-bright-green)' }}
            />
            <span className="text-sm" style={{ color: 'var(--yoa-cool-gray)' }}>
              Prosci Certified
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: 'var(--yoa-bright-green)', animationDelay: '0.5s' }}
            />
            <span className="text-sm" style={{ color: 'var(--yoa-cool-gray)' }}>
              Insurance Industry Focus
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: 'var(--yoa-bright-green)', animationDelay: '1s' }}
            />
            <span className="text-sm" style={{ color: 'var(--yoa-cool-gray)' }}>
              Results in 12 Weeks
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <span
          className="text-xs uppercase tracking-widest"
          style={{ color: 'var(--yoa-cool-gray)' }}
        >
          Scroll to explore
        </span>
        <motion.div
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <ChevronDown
            className="w-6 h-6"
            style={{ color: 'var(--yoa-bright-green)' }}
            aria-hidden="true"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default HeroSection
