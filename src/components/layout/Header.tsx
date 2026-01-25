import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Shield, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

// YOA Logo Component
const YOALogo = ({ className = '' }: { className?: string }) => (
  <svg
    viewBox="0 0 280 60"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="YOA Insurance Brokers"
  >
    <g>
      <rect
        x="2"
        y="2"
        width="56"
        height="56"
        rx="4"
        stroke="var(--yoa-bright-green)"
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M30 48C30 48 18 38 18 28C18 22 22 18 28 18C30 18 32 19 33 20C34 19 36 18 38 18C44 18 48 22 48 28C48 38 36 48 36 48"
        stroke="var(--yoa-dark-green)"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M24 32C24 32 28 28 32 24C36 28 44 20 44 20"
        stroke="var(--yoa-bright-green)"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="30" cy="14" r="3" fill="var(--yoa-dark-green)" />
    </g>
    <text
      x="70"
      y="42"
      fontFamily="var(--font-display)"
      fontSize="36"
      fontWeight="bold"
      fill="var(--yoa-dark-green)"
    >
      YOA
    </text>
    <line x1="145" y1="12" x2="145" y2="48" stroke="var(--yoa-dark-green)" strokeWidth="2" />
    <text
      x="155"
      y="30"
      fontFamily="var(--font-body)"
      fontSize="16"
      fontWeight="600"
      fill="var(--yoa-bright-green)"
    >
      Insurance
    </text>
    <text
      x="155"
      y="48"
      fontFamily="var(--font-body)"
      fontSize="16"
      fontWeight="600"
      fill="var(--yoa-bright-green)"
    >
      Brokers
    </text>
  </svg>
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
          {isHomePage ? (
            <a
              href="#solution"
              className="text-sm font-medium transition-colors hover:text-[var(--yoa-bright-green)]"
              style={{ color: 'var(--yoa-cool-gray)' }}
            >
              Our Approach
            </a>
          ) : (
            <Link
              to="/#solution"
              className="text-sm font-medium transition-colors hover:text-[var(--yoa-bright-green)]"
              style={{ color: 'var(--yoa-cool-gray)' }}
            >
              Our Approach
            </Link>
          )}
          <Link
            to="/case-studies"
            className="text-sm font-medium transition-colors hover:text-[var(--yoa-bright-green)]"
            style={{ color: location.pathname === '/case-studies' ? 'var(--yoa-bright-green)' : 'var(--yoa-cool-gray)' }}
          >
            Our Work
          </Link>
          {isHomePage ? (
            <a
              href="#roi"
              className="text-sm font-medium transition-colors hover:text-[var(--yoa-bright-green)]"
              style={{ color: 'var(--yoa-cool-gray)' }}
            >
              ROI Calculator
            </a>
          ) : (
            <Link
              to="/#roi"
              className="text-sm font-medium transition-colors hover:text-[var(--yoa-bright-green)]"
              style={{ color: 'var(--yoa-cool-gray)' }}
            >
              ROI Calculator
            </Link>
          )}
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
            {isHomePage ? (
              <a
                href="#solution"
                className="text-sm font-medium py-2 transition-colors hover:text-[var(--yoa-bright-green)]"
                style={{ color: 'var(--yoa-cool-gray)' }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Our Approach
              </a>
            ) : (
              <Link
                to="/#solution"
                className="text-sm font-medium py-2 transition-colors hover:text-[var(--yoa-bright-green)]"
                style={{ color: 'var(--yoa-cool-gray)' }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Our Approach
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
            {isHomePage ? (
              <a
                href="#roi"
                className="text-sm font-medium py-2 transition-colors hover:text-[var(--yoa-bright-green)]"
                style={{ color: 'var(--yoa-cool-gray)' }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                ROI Calculator
              </a>
            ) : (
              <Link
                to="/#roi"
                className="text-sm font-medium py-2 transition-colors hover:text-[var(--yoa-bright-green)]"
                style={{ color: 'var(--yoa-cool-gray)' }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                ROI Calculator
              </Link>
            )}
          </div>
        </motion.nav>
      )}
    </motion.header>
  )
}

export { YOALogo }
export default Header
