import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

/**
 * Animated Counter Component
 * Displays numbers that animate up when scrolled into view
 */
const AnimatedCounter = ({
  end,
  start = 0,
  duration = 2.5,
  delay = 0,
  decimals = 0,
  prefix = '',
  suffix = '',
  separator = ',',
  className = '',
  enableGlow = false,
  threshold = 0.3,
  triggerOnce = true
}) => {
  const { ref, inView } = useInView({
    threshold,
    triggerOnce
  });

  return (
    <span
      ref={ref}
      className={`
        inline-block tabular-nums
        ${enableGlow ? 'glow-number' : ''}
        ${className}
      `}
    >
      {inView ? (
        <CountUp
          start={start}
          end={end}
          duration={duration}
          delay={delay}
          decimals={decimals}
          prefix={prefix}
          suffix={suffix}
          separator={separator}
          useEasing={true}
          easingFn={(t, b, c, d) => {
            // Custom easeOutExpo for smooth deceleration
            return t === d ? b + c : c * (-Math.pow(2, -10 * t / d) + 1) + b;
          }}
        />
      ) : (
        <span>{prefix}{start}{suffix}</span>
      )}
    </span>
  );
};

/**
 * Stat Card with Animated Counter
 * Pre-styled card for displaying key metrics
 */
export const StatCard = ({
  value,
  label,
  prefix = '',
  suffix = '',
  description = '',
  className = '',
  valueClassName = '',
  enableGlow = true,
  icon: Icon = null
}) => {
  return (
    <div className={`glass-card p-6 text-center ${className}`}>
      {Icon && (
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 rounded-xl bg-primary-bright/10 flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary-bright" />
          </div>
        </div>
      )}
      <div className={`text-4xl md:text-5xl font-bold mb-2 ${valueClassName}`}>
        <AnimatedCounter
          end={value}
          prefix={prefix}
          suffix={suffix}
          enableGlow={enableGlow}
          className={enableGlow ? 'text-primary-bright' : 'text-white'}
        />
      </div>
      <div className="text-lg font-medium text-white mb-1">{label}</div>
      {description && (
        <div className="text-sm text-neutral-400">{description}</div>
      )}
    </div>
  );
};

/**
 * Hero Stat - Large featured statistic
 * For primary metrics that need emphasis
 */
export const HeroStat = ({
  value,
  label,
  prefix = '',
  suffix = '',
  subtext = '',
  className = ''
}) => {
  return (
    <div className={`text-center ${className}`}>
      <div className="text-7xl md:text-8xl lg:text-9xl font-bold glow-number text-primary-bright mb-4">
        <AnimatedCounter
          end={value}
          prefix={prefix}
          suffix={suffix}
          duration={3}
          enableGlow={true}
        />
      </div>
      <div className="text-2xl md:text-3xl font-semibold text-white mb-2">
        {label}
      </div>
      {subtext && (
        <div className="text-neutral-400 text-lg">{subtext}</div>
      )}
    </div>
  );
};

export default AnimatedCounter;
