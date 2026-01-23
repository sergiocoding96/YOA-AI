import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

/**
 * Back to Top Button Component
 * Floating button that appears after scrolling down
 */
const BackToTop = ({ showAfter = 400 }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > showAfter);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showAfter]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      className={`
        fixed bottom-8 right-8 z-50
        w-12 h-12 rounded-full
        flex items-center justify-center
        bg-primary-bright/20 backdrop-blur-lg
        border border-primary-bright/30
        text-primary-bright
        transition-all duration-300
        hover:bg-primary-bright/30 hover:scale-110
        focus:outline-none focus:ring-2 focus:ring-primary-bright focus:ring-offset-2 focus:ring-offset-background
        animate-fade-in-up
      `}
      aria-label="Scroll to top"
    >
      <ChevronUp className="w-6 h-6" />
    </button>
  );
};

export default BackToTop;
