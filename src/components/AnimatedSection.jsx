import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

/**
 * Animated Section Component
 * Wraps content with scroll-triggered fade-in animations
 */
const AnimatedSection = ({
  children,
  className = '',
  delay = 0,
  direction = 'up', // 'up', 'down', 'left', 'right', 'none'
  threshold = 0.1,
  triggerOnce = true,
  duration = 0.6,
  as = 'div'
}) => {
  const { ref, inView } = useInView({
    threshold,
    triggerOnce
  });

  // Define initial position based on direction
  // Note: Only using y-axis translations to prevent horizontal overflow issues
  const getInitialPosition = () => {
    switch (direction) {
      case 'up':
        return { y: 40 };
      case 'down':
        return { y: -40 };
      case 'left':
        return { y: 30 }; // Changed from x translation to prevent overflow
      case 'right':
        return { y: 30 }; // Changed from x translation to prevent overflow
      case 'none':
      default:
        return { y: 0 };
    }
  };

  const initial = getInitialPosition();

  const variants = {
    hidden: {
      opacity: 0,
      y: initial.y
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1] // cubic-bezier for smooth easing
      }
    }
  };

  const MotionComponent = motion[as] || motion.div;

  return (
    <MotionComponent
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={variants}
      className={className}
    >
      {children}
    </MotionComponent>
  );
};

export default AnimatedSection;
