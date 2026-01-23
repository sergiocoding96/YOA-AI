import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Menu, X } from 'lucide-react';
import { YOALogo } from './YOALogo';

/**
 * Navigation Component
 * Fixed glassmorphic navigation with mobile menu support
 */
const Navigation = ({ navItems = [], activeSection = '' }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-50 py-3 sm:py-4
        transition-all duration-300
        ${isScrolled ? 'glass-nav shadow-lg' : 'bg-transparent'}
      `}
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <YOALogo className="h-10 w-auto" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`
                text-sm font-medium transition-colors duration-200
                ${activeSection === item.id
                  ? 'text-primary-bright'
                  : 'text-neutral-400 hover:text-white'}
              `}
            >
              {item.label}
            </button>
          ))}
          <Link
            to="/opportunities"
            className="text-sm font-medium text-neutral-400 hover:text-white transition-colors duration-200"
          >
            Opportunities
          </Link>
        </div>

        {/* Aegis Badge */}
        <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.1] backdrop-blur-xl">
          <Shield className="w-4 h-4 text-primary-bright" />
          <span className="text-sm text-neutral-400">Aegis Intelligence</span>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass-nav border-t border-white/10">
          <div className="px-4 sm:px-6 lg:px-8 py-4 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`
                  block w-full text-left py-2 text-sm font-medium transition-colors
                  ${activeSection === item.id
                    ? 'text-primary-bright'
                    : 'text-neutral-400 hover:text-white'}
                `}
              >
                {item.label}
              </button>
            ))}
            <Link
              to="/opportunities"
              className="block w-full text-left py-2 text-sm font-medium text-neutral-400 hover:text-white transition-colors"
            >
              Opportunities
            </Link>
            <div className="flex items-center gap-2 pt-4 border-t border-white/10">
              <Shield className="w-4 h-4 text-primary-bright" />
              <span className="text-sm text-neutral-400">Aegis Intelligence</span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
