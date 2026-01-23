import React from 'react';
import { Check, X } from 'lucide-react';
import { GlassCard, AnimatedSection } from '../components';
import { pricingTiers, featureComparison } from '../data/pricing';

/**
 * Pricing Section Component
 * Three-tier pricing with feature comparison table
 */
const PricingSection = () => {
  const getColorClasses = (color, highlighted) => {
    if (color === 'primary') {
      return {
        border: 'border-primary-bright',
        text: 'text-primary-bright',
        badge: 'bg-primary-bright text-black',
        button: 'bg-primary-bright text-black hover:bg-primary-bright/90',
        check: 'text-primary-bright'
      };
    }
    if (color === 'accent') {
      return {
        border: 'border-accent/30',
        text: 'text-accent',
        badge: '',
        button: 'border border-accent text-accent hover:bg-accent/10',
        check: 'text-accent'
      };
    }
    return {
      border: 'border-white/10',
      text: 'text-neutral-400',
      badge: '',
      button: 'border border-white/10 text-neutral-400 hover:bg-white/5',
      check: 'text-secondary'
    };
  };

  return (
    <section id="pricing" className="relative py-20 sm:py-28 md:py-36 lg:py-40 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16 sm:mb-20 md:mb-24 lg:mb-28">
          <span className="inline-block px-5 py-2 rounded-full text-sm font-medium mb-6 sm:mb-8 bg-accent/10 border border-accent/20 text-accent">
            Investment
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 px-2">
            Pricing & <span className="gradient-text">Packages</span>
          </h2>
          <p className="text-lg sm:text-xl max-w-3xl mx-auto text-neutral-400 px-2 leading-relaxed">
            Choose the plan that fits your scale
          </p>
        </AnimatedSection>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16 lg:mb-20">
          {pricingTiers.map((tier, index) => {
            const colors = getColorClasses(tier.color, tier.highlighted);

            return (
              <AnimatedSection key={tier.id} delay={0.2 + index * 0.1}>
                <GlassCard
                  hover={false}
                  className={`
                    relative h-full flex flex-col
                    ${tier.highlighted ? `border-2 ${colors.border}` : ''}
                  `}
                >
                  {/* Badge */}
                  {tier.badge && (
                    <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-semibold ${colors.badge}`}>
                      {tier.badge}
                    </div>
                  )}

                  {/* Tier Header */}
                  <div className="mb-8">
                    <div className={`text-sm sm:text-base font-medium mb-3 ${colors.text}`}>
                      {tier.name}
                    </div>
                    <div className="text-4xl sm:text-5xl font-bold text-white mb-2">{tier.price}</div>
                    <div className="text-sm sm:text-base text-neutral-400">{tier.priceNote}</div>
                  </div>

                  <div className="h-px w-full bg-white/10 mb-8" />

                  {/* Features */}
                  <ul className="space-y-4 mb-10 flex-1">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm sm:text-base text-zinc-300">
                        <Check className={`w-5 h-5 shrink-0 ${colors.check}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button
                    className={`
                      w-full py-3.5 rounded-lg text-sm sm:text-base font-medium transition-all duration-300
                      ${colors.button}
                      ${tier.cta.disabled ? 'opacity-50 cursor-not-allowed' : ''}
                    `}
                    disabled={tier.cta.disabled}
                  >
                    {tier.cta.text}
                  </button>
                </GlassCard>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Feature Comparison Table */}
        <AnimatedSection delay={0.5}>
          <GlassCard hover={false} className="overflow-x-auto p-6 sm:p-8 lg:p-10">
            <h3 className="text-xl sm:text-2xl font-semibold mb-8">Feature Comparison</h3>
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-5 text-sm sm:text-base font-semibold text-neutral-400">
                    Feature
                  </th>
                  <th className="text-center py-5 text-sm sm:text-base font-semibold text-neutral-400">
                    Starter
                  </th>
                  <th className="text-center py-5 text-sm sm:text-base font-semibold text-primary-bright">
                    Professional
                  </th>
                  <th className="text-center py-5 text-sm sm:text-base font-semibold text-accent">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {featureComparison.map((row, i) => (
                  <tr key={i} className="border-b border-white/[0.05]">
                    <td className="py-5 text-sm sm:text-base text-zinc-300">{row.feature}</td>
                    <td className="py-5 text-center">
                      {typeof row.starter === 'boolean' ? (
                        row.starter ? (
                          <Check className="w-5 h-5 mx-auto text-secondary" />
                        ) : (
                          <X className="w-5 h-5 mx-auto text-zinc-600" />
                        )
                      ) : (
                        <span className="text-sm sm:text-base text-neutral-400">{row.starter}</span>
                      )}
                    </td>
                    <td className="py-5 text-center">
                      {typeof row.professional === 'boolean' ? (
                        row.professional ? (
                          <Check className="w-5 h-5 mx-auto text-primary-bright" />
                        ) : (
                          <X className="w-5 h-5 mx-auto text-zinc-600" />
                        )
                      ) : (
                        <span className="text-sm sm:text-base font-medium text-primary-bright">
                          {row.professional}
                        </span>
                      )}
                    </td>
                    <td className="py-5 text-center">
                      {typeof row.enterprise === 'boolean' ? (
                        row.enterprise ? (
                          <Check className="w-5 h-5 mx-auto text-accent" />
                        ) : (
                          <X className="w-5 h-5 mx-auto text-zinc-600" />
                        )
                      ) : (
                        <span className="text-sm sm:text-base font-medium text-accent">
                          {row.enterprise}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </GlassCard>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default PricingSection;
