import React from 'react';
import { Clock, Zap, X, Check } from 'lucide-react';
import { useScrollReveal } from '../hooks';

/**
 * Problem Section - Apple-inspired comparison
 * Clean side-by-side comparison of old vs new
 */
const ProblemSection = () => {
  const [headerRef, headerVisible] = useScrollReveal();
  const [comparisonRef, comparisonVisible] = useScrollReveal();

  const oldWayItems = [
    { text: 'Manual proposal drafting', time: '2 days minimum' },
    { text: 'Knowledge trapped in emails', time: 'Lost productivity' },
    { text: 'Reactive client management', time: 'Missed opportunities' },
    { text: 'Limited processing capacity', time: '100 claims/month' },
  ];

  const newWayItems = [
    { text: 'AI-generated proposals', time: '30 minutes' },
    { text: 'Unified knowledge bank', time: 'Instant recall' },
    { text: 'Predictive lead scoring', time: 'Proactive outreach' },
    { text: 'Scaled processing power', time: '210+ claims/month' },
  ];

  return (
    <section id="problem" className="section-auto bg-black">
      <div className="container-lg">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`reveal text-center mb-20 ${headerVisible ? 'visible' : ''}`}
        >
          <div className="badge mb-6">The Challenge</div>
          <h2 className="text-display mb-6">
            The bottleneck
            <br />
            <span className="text-muted">holding you back.</span>
          </h2>
          <p className="text-body-lg text-muted max-w-xl mx-auto">
            Your expertise is limitless. Your bandwidth isn't.
          </p>
        </div>

        {/* Comparison Cards */}
        <div
          ref={comparisonRef}
          className={`reveal comparison-grid ${comparisonVisible ? 'visible' : ''}`}
        >
          {/* Old Way */}
          <div className="comparison-card old">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                <Clock size={20} className="text-red-400" />
              </div>
              <h3 className="text-title text-gray-400">The Old Way</h3>
            </div>

            <div className="space-y-4">
              {oldWayItems.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 py-4 border-b border-white/5 last:border-0"
                >
                  <X size={18} className="text-red-400/60 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-gray-400">{item.text}</div>
                    <div className="text-sm text-gray-600 mt-1">{item.time}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
              <div className="text-4xl font-bold text-gray-500">100</div>
              <div className="text-sm text-gray-600 mt-1">Claims per month ceiling</div>
            </div>
          </div>

          {/* New Way */}
          <div className="comparison-card new">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Zap size={20} className="text-primary" />
              </div>
              <h3 className="text-title text-primary">The Aegis Way</h3>
            </div>

            <div className="space-y-4">
              {newWayItems.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 py-4 border-b border-primary/10 last:border-0"
                >
                  <Check size={18} className="text-primary mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-white">{item.text}</div>
                    <div className="text-sm text-primary/70 mt-1">{item.time}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-primary/10">
              <div className="text-4xl font-bold text-primary">210+</div>
              <div className="text-sm text-gray-500 mt-1">Claims unlocked monthly</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
