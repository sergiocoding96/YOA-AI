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
    <section id="pricing" className="relative py-28 sm:py-36 md:py-44 lg:py-52 overflow-hidden">
      <div className="w-full max-w-6xl mx-auto px-8 sm:px-12 lg:px-16">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-20 sm:mb-24 md:mb-28 lg:mb-32">
          <span className="inline-block px-6 py-2.5 rounded-full text-sm font-medium mb-8 sm:mb-10 bg-accent/10 border border-accent/20 text-accent">
            Investment
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 sm:mb-10">
            Pricing & <span className="gradient-text">Packages</span>
          </h2>
          <p className="text-lg sm:text-xl max-w-3xl mx-auto text-neutral-400 leading-relaxed">
            Choose the plan that fits your scale
          </p>
        </AnimatedSection>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10 mb-20 lg:mb-24">
          {pricingTiers.map((tier, index) => {
            const colors = getColorClasses(tier.color, tier.highlighted);

            return (
              <AnimatedSection key={tier.id} delay={0.2 + index * 0.1}>
                <GlassCard
                  hover={false}
                  padding="spacious"
                  className={`
                    relative h-full flex flex-col
                    ${tier.highlighted ? `border-2 ${colors.border}` : ''}
                  `}
                >
                  {/* Badge */}
                  {tier.badge && (
                    <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full text-xs font-semibold ${colors.badge}`}>
                      {tier.badge}
                    </div>
                  )}

                  {/* Tier Header */}
                  <div className="mb-10">
                    <div className={`text-sm sm:text-base font-medium mb-4 ${colors.text}`}>
                      {tier.name}
                    </div>
                    <div className="text-4xl sm:text-5xl font-bold text-white mb-3">{tier.price}</div>
                    <div className="text-sm sm:text-base text-neutral-400">{tier.priceNote}</div>
                  </div>

                  <div className="h-px w-full bg-white/10 mb-10" />

                  {/* Features */}
                  <ul className="space-y-5 mb-12 flex-1">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-4 text-sm sm:text-base text-zinc-300">
                        <Check className={`w-5 h-5 shrink-0 ${colors.check}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button
                    className={`
                      w-full py-4 rounded-xl text-sm sm:text-base font-medium transition-all duration-300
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
          <GlassCard hover={false} padding="spacious" className="overflow-x-auto">
            <h3 className="text-xl sm:text-2xl font-semibold mb-10">Feature Comparison</h3>
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-6 text-sm sm:text-base font-semibold text-neutral-400">
                    Feature
                  </th>
                  <th className="text-center py-6 text-sm sm:text-base font-semibold text-neutral-400">
                    Starter
                  </th>
                  <th className="text-center py-6 text-sm sm:text-base font-semibold text-primary-bright">
                    Professional
                  </th>
                  <th className="text-center py-6 text-sm sm:text-base font-semibold text-accent">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {featureComparison.map((row, i) => (
                  <tr key={i} className="border-b border-white/[0.05]">
                    <td className="py-6 text-sm sm:text-base text-zinc-300">{row.feature}</td>
                    <td className="py-6 text-center">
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
                    <td className="py-6 text-center">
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
                    <td className="py-6 text-center">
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
