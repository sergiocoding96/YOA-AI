/**
 * YOA Aegis Intelligence Pricing Data
 * Placeholder pricing with TBD values as requested
 */

export const pricingTiers = [
  {
    id: 'starter',
    name: 'Starter',
    price: '—',
    priceNote: 'Pricing TBD',
    description: 'Perfect for small teams getting started with AI',
    color: 'neutral', // gray
    highlighted: false,
    features: [
      'Knowledge Bank Access',
      'Basic Proposal Templates',
      '10 Proposals/month',
      'Email Support',
      'Standard Analytics'
    ],
    cta: {
      text: 'Coming Soon',
      disabled: true
    }
  },
  {
    id: 'professional',
    name: 'Professional',
    price: '—',
    priceNote: 'Pricing TBD',
    description: 'Scale your operations with advanced AI capabilities',
    color: 'primary', // green
    highlighted: true,
    badge: 'RECOMMENDED',
    features: [
      'Everything in Starter',
      'Unlimited Knowledge Bank',
      '50 Proposals/month',
      'Predictive Analytics',
      'API Access',
      'Priority Support',
      'Custom Training (10 hrs)'
    ],
    cta: {
      text: 'Coming Soon',
      disabled: true
    }
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: '—',
    priceNote: 'Custom Pricing',
    description: 'Full AI transformation for large organizations',
    color: 'accent', // teal
    highlighted: false,
    features: [
      'Everything in Professional',
      'Unlimited Proposals',
      'Dedicated AI Training',
      'Multi-location Support',
      'Custom Integrations',
      'Dedicated Account Manager',
      'SLA Guarantee'
    ],
    cta: {
      text: 'Contact Us',
      disabled: false
    }
  }
];

export const featureComparison = [
  {
    feature: 'Knowledge Bank Access',
    starter: true,
    professional: true,
    enterprise: true
  },
  {
    feature: 'Proposal Generation',
    starter: '10/mo',
    professional: '50/mo',
    enterprise: 'Unlimited'
  },
  {
    feature: 'Predictive Analytics',
    starter: false,
    professional: true,
    enterprise: true
  },
  {
    feature: 'Custom Training',
    starter: false,
    professional: '10 hrs',
    enterprise: 'Unlimited'
  },
  {
    feature: 'API Access',
    starter: false,
    professional: true,
    enterprise: true
  },
  {
    feature: 'Priority Support',
    starter: false,
    professional: true,
    enterprise: true
  },
  {
    feature: 'Dedicated Account Manager',
    starter: false,
    professional: false,
    enterprise: true
  }
];

export default { pricingTiers, featureComparison };
