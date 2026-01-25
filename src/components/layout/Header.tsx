import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Shield, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import yoaLogo from '@/assets/yoa-logo.png'

// YOA Logo Component
const YOALogo = ({ className = '' }: { className?: string }) => (
  <img
    src={yoaLogo}
    alt="YOA Insurance Brokers"
    className={className}
  />
)

interface HeaderProps {
  className?: string
}

export function Header({ className = '' }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()
  const isHomePage = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4 transition-all duration-300 ${
        isScrolled
          ? 'bg-[var(--background-dark)]/80 backdrop-blur-xl border-b border-white/[0.05]'
          : ''
      } ${className}`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center" aria-label="YOA Insurance Brokers Home">
          <YOALogo className="h-10 w-auto" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {isHomePage ? (
            <a
              href="#promise"
              className="text-sm font-medium transition-colors hover:text-[var(--yoa-bright-green)]"
              style={{ color: 'var(--yoa-cool-gray)' }}
            >
              The Opportunity
            </a>
          ) : (
            <Link
              to="/#promise"
              className="text-sm font-medium transition-colors hover:text-[var(--yoa-bright-green)]"
              style={{ color: 'var(--yoa-cool-gray)' }}
            >
              The Opportunity
            </Link>
          )}
          <Link
            to="/case-studies"
            className="text-sm font-medium transition-colors hover:text-[var(--yoa-bright-green)]"
            style={{ color: location.pathname === '/case-studies' ? 'var(--yoa-bright-green)' : 'var(--yoa-cool-gray)' }}
          >
            Our Work
          </Link>
          <Link
            to="/yoa-proposal"
            className="text-sm font-medium transition-colors hover:text-[var(--yoa-bright-green)]"
            style={{ color: location.pathname === '/yoa-proposal' ? 'var(--yoa-bright-green)' : 'var(--yoa-cool-gray)' }}
          >
            YOA Proposal
          </Link>
        </nav>

        {/* Badge */}
        <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.1] backdrop-blur-xl">
          <Shield className="w-4 h-4" style={{ color: 'var(--yoa-bright-green)' }} />
          <span className="text-sm" style={{ color: 'var(--yoa-cool-gray)' }}>
            Claims Knowledge Assistant
          </span>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg bg-white/[0.05] border border-white/[0.1]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5" style={{ color: 'var(--yoa-bright-green)' }} />
          ) : (
            <Menu className="w-5 h-5" style={{ color: 'var(--yoa-bright-green)' }} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.nav
          className="md:hidden absolute top-full left-0 right-0 bg-[var(--background-dark)]/95 backdrop-blur-xl border-b border-white/[0.05] py-4 px-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-4">
            {isHomePage ? (
              <a
                href="#promise"
                className="text-sm font-medium py-2 transition-colors hover:text-[var(--yoa-bright-green)]"
                style={{ color: 'var(--yoa-cool-gray)' }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                The Opportunity
              </a>
            ) : (
              <Link
                to="/#promise"
                className="text-sm font-medium py-2 transition-colors hover:text-[var(--yoa-bright-green)]"
                style={{ color: 'var(--yoa-cool-gray)' }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                The Opportunity
              </Link>
            )}
            <Link
              to="/case-studies"
              className="text-sm font-medium py-2 transition-colors hover:text-[var(--yoa-bright-green)]"
              style={{ color: location.pathname === '/case-studies' ? 'var(--yoa-bright-green)' : 'var(--yoa-cool-gray)' }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Our Work
            </Link>
            <Link
              to="/yoa-proposal"
              className="text-sm font-medium py-2 transition-colors hover:text-[var(--yoa-bright-green)]"
              style={{ color: location.pathname === '/yoa-proposal' ? 'var(--yoa-bright-green)' : 'var(--yoa-cool-gray)' }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              YOA Proposal
            </Link>
          </div>
        </motion.nav>
      )}
    </motion.header>
  )
}

export { YOALogo }
export default Header
