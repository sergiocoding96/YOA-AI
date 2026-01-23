import React, { useEffect, useState, useRef } from 'react';
import { TrendingUp, Clock, Activity, Shield } from 'lucide-react';
import { useScrollReveal } from '../hooks';

/**
 * Animated Counter Hook
 */
const useCounter = (end, duration = 2000, startCounting = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startCounting) return;

    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, startCounting]);

  return count;
};

/**
 * Metrics Section - Apple-inspired big number showcase
 * Large typography with animated counters
 */
const MetricsSection = () => {
  const [headerRef, headerVisible] = useScrollReveal();
  const [metricsRef, metricsVisible] = useScrollReveal({ threshold: 0.3 });
  const [tableRef, tableVisible] = useScrollReveal();

  const metrics = [
    {
      value: 110,
      suffix: '%',
      prefix: '+',
      label: 'Increase in Claims Capacity',
      description: 'Process more than double the claims',
      icon: TrendingUp,
    },
    {
      value: 96,
      suffix: '%',
      prefix: '-',
      label: 'Reduction in Proposal Time',
      description: 'From 2 days to 30 minutes',
      icon: Clock,
    },
    {
      value: 80,
      suffix: '%',
      prefix: '',
      label: 'Faster Query Response',
      description: 'From hours to seconds',
      icon: Activity,
    },
    {
      value: 99,
      suffix: '%',
      prefix: '',
      label: 'Output Consistency',
      description: 'Standardized quality every time',
      icon: Shield,
    },
  ];

  const transformationData = [
    { metric: 'Monthly Claims Capacity', before: '100', after: '210+', improvement: '+110%' },
    { metric: 'Proposal Generation', before: '2 days', after: '30 min', improvement: '-96%' },
    { metric: 'Knowledge Query', before: 'Hours', after: 'Seconds', improvement: '~80%' },
    { metric: 'Consistency Rate', before: 'Variable', after: '99%', improvement: 'Standard' },
    { metric: 'Availability', before: 'Business hrs', after: '24/7', improvement: 'Always on' },
  ];

  return (
    <section id="metrics" className="section-auto">
      <div className="container-lg">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`reveal text-center mb-20 ${headerVisible ? 'visible' : ''}`}
        >
          <div className="badge mb-6">Results</div>
          <h2 className="text-display mb-6">
            The numbers
            <br />
            <span className="text-gradient">speak for themselves.</span>
          </h2>
        </div>

        {/* Big Metrics Grid */}
        <div
          ref={metricsRef}
          className={`reveal grid-4 mb-20 ${metricsVisible ? 'visible' : ''}`}
        >
          {metrics.map((metric, index) => {
            const count = useCounter(metric.value, 2000, metricsVisible);
            const Icon = metric.icon;

            return (
              <div
                key={index}
                className="text-center py-8"
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className="metric-value">
                  {metric.prefix}{count}{metric.suffix}
                </div>
                <div className="text-sm font-medium text-white mt-3 mb-1">
                  {metric.label}
                </div>
                <div className="text-xs text-gray-500">
                  {metric.description}
                </div>
              </div>
            );
          })}
        </div>

        {/* Transformation Table */}
        <div
          ref={tableRef}
          className={`reveal ${tableVisible ? 'visible' : ''}`}
        >
          <div className="card overflow-hidden p-0">
            <div className="p-6 border-b border-white/5">
              <h3 className="text-title">Before & After Aegis</h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px]">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left p-4 text-sm font-medium text-gray-500">Metric</th>
                    <th className="text-center p-4 text-sm font-medium text-gray-500">Before</th>
                    <th className="text-center p-4 text-sm font-medium text-gray-500">After</th>
                    <th className="text-right p-4 text-sm font-medium text-gray-500">Impact</th>
                  </tr>
                </thead>
                <tbody>
                  {transformationData.map((row, i) => (
                    <tr
                      key={i}
                      className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="p-4 text-white">{row.metric}</td>
                      <td className="p-4 text-center text-gray-500">{row.before}</td>
                      <td className="p-4 text-center text-primary font-medium">{row.after}</td>
                      <td className="p-4 text-right">
                        <span className="inline-flex px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                          {row.improvement}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
