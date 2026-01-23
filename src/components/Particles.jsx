import React, { useMemo } from 'react';

/**
 * Floating Particles Background Component
 * Creates an animated particle effect with YOA brand colors
 */
const Particles = ({ count = 25 }) => {
  // Generate particles with consistent random values (memoized for performance)
  const particles = useMemo(() => {
    return [...Array(count)].map((_, i) => ({
      id: i,
      size: Math.random() * 8 + 4,
      color: i % 3 === 0 ? '#84BD00' : i % 3 === 1 ? '#007B5F' : '#A2AAAD',
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full particle"
          style={{
            width: particle.size + 'px',
            height: particle.size + 'px',
            backgroundColor: particle.color,
            opacity: 0.3,
            left: particle.left + '%',
            top: particle.top + '%',
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: particle.delay + 's'
          }}
        />
      ))}
    </div>
  );
};

export default Particles;
