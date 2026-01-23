import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks';

/**
 * Pricing Section - Apple-inspired clean pricing cards
 * Minimalist design with clear hierarchy
 */
const PricingSection = () => {
  const [headerRef, headerVisible] = useScrollReveal();
  const [cardsRef, cardsVisible] = useScrollReveal();

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      price: 'Contact',
      period: 'for pricing',
      description: 'For small teams getting started with AI automation.',
      features: [
        'Up to 10 proposals/month',
        'Basic Knowledge Bank',
        'Email support',
        'Standard analytics',
        '1 user seat',
      ],
      cta: 'Get Started',
      featured: false,
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 'Contact',
      period: 'for pricing',
      description: 'For scaling operations with advanced capabilities.',
      features: [
        'Up to 50 proposals/month',
        'Full Knowledge Bank',
        'Priority support',
        'Advanced analytics',
        '5 user seats',
        'Custom integrations',
        'Predictive lead scoring',
      ],
      cta: 'Start Free Trial',
      featured: true,
      badge: 'Most Popular',
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      description: 'For full transformation with unlimited scale.',
      features: [
        'Unlimited proposals',
        'Enterprise Knowledge Bank',
        '24/7 dedicated support',
        'Custom analytics dashboard',
        'Unlimited users',
        'API access',
        'White-label options',
        'Dedicated success manager',
      ],
      cta: 'Contact Sales',
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="section-auto">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-top pointer-events-none" />

      <div className="container-lg relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`reveal text-center mb-20 ${headerVisible ? 'visible' : ''}`}
        >
          <div className="badge mb-6">Pricing</div>
          <h2 className="text-display mb-6">
            Choose your
            <br />
            <span className="text-gradient">plan.</span>
          </h2>
          <p className="text-body-lg text-muted max-w-xl mx-auto">
            Flexible options that scale with your business.
          </p>
        </div>

        {/* Pricing Cards */}
        <div
          ref={cardsRef}
          className={`reveal grid-3 items-stretch ${cardsVisible ? 'visible' : ''}`}
        >
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              className={`pricing-card relative flex flex-col ${plan.featured ? 'featured' : ''}`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="badge">{plan.badge}</span>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-6">
                <h3 className={`text-sm font-medium mb-2 ${plan.featured ? 'text-primary' : 'text-gray-400'}`}>
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-sm text-gray-500">{plan.period}</span>
                </div>
                <p className="text-sm text-gray-500 mt-3">
                  {plan.description}
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/5 mb-6" />

              {/* Features */}
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check
                      size={16}
                      className={`mt-0.5 flex-shrink-0 ${plan.featured ? 'text-primary' : 'text-gray-500'}`}
                    />
                    <span className="text-sm text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`
                  w-full py-3 rounded-full text-sm font-medium
                  flex items-center justify-center gap-2
                  transition-all duration-300
                  ${plan.featured
                    ? 'btn-primary'
                    : 'bg-white/5 text-white hover:bg-white/10'
                  }
                `}
              >
                {plan.cta}
                <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className={`reveal reveal-delay-3 ${cardsVisible ? 'visible' : ''} text-center mt-12`}>
          <p className="text-sm text-gray-500">
            All plans include a 14-day free trial. No credit card required.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
