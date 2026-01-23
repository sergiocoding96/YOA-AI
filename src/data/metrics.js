/**
 * YOA Aegis Intelligence - Key Business Metrics
 * Core statistics and improvements from the business case
 */

export const coreMetrics = {
  claimsCapacity: {
    current: 100,
    projected: 210,
    improvement: '+110%',
    label: 'Monthly Claims Capacity'
  },
  proposalTime: {
    current: '2 days',
    projected: '30 min',
    improvement: '-96%',
    label: 'Proposal Generation'
  },
  queryResponse: {
    current: 'Hours',
    projected: 'Seconds',
    improvement: '~80% faster',
    label: 'Knowledge Query Response'
  },
  consistency: {
    current: 'Variable',
    projected: '99%',
    improvement: 'Standardized',
    label: 'Output Consistency Rate'
  },
  availability: {
    current: 'Business hours',
    projected: '24/7',
    improvement: '∞',
    label: 'System Availability'
  }
};

export const companyProfile = {
  name: 'YOA Insurance Brokers',
  employees: 70,
  locations: 4,
  established: 'Nigerian insurance brokerage',
  challenge: 'Scaling operations without proportional headcount increase'
};

export const aegisValueProposition = {
  tagline: 'Brokering, but with superpowers',
  subtitle: 'Scale from 100 to 210+ claims/month without adding headcount',
  description: 'Aegis Intelligence transforms your institutional knowledge into a 24/7 AI-powered asset that handles the heavy lifting.',
  pillars: [
    {
      name: 'Knowledge Bank',
      description: 'Sovereign repository of all policies, procedures, and institutional knowledge',
      icon: 'Database'
    },
    {
      name: 'Proposal Engine',
      description: 'AI-powered proposal generation with your voice, your standards',
      icon: 'FileText'
    },
    {
      name: 'Predictive Analytics',
      description: 'Anticipate claims patterns and optimize resource allocation',
      icon: 'Brain'
    }
  ]
};

export const roiAssumptions = {
  claimsMultiplier: 2.1, // 100 → 210+ claims
  timeReduction: 0.8, // 80% reduction in proposal time
  efficiencyGain: 0.3, // 30% efficiency improvement
  avgClaimValueNaira: 500000, // ₦500k average
  monthlyStaffCostNaira: 2000000, // ₦2M default
  paybackMonths: 6 // Typical payback period
};

export const transformationMetrics = [
  {
    metric: 'Monthly Claims Capacity',
    before: '100',
    after: '210+',
    improvement: '+110%'
  },
  {
    metric: 'Proposal Generation Time',
    before: '2 days',
    after: '30 min',
    improvement: '-96%'
  },
  {
    metric: 'Knowledge Query Response',
    before: 'Hours',
    after: 'Seconds',
    improvement: '~80% faster'
  },
  {
    metric: 'Consistency Rate',
    before: 'Variable',
    after: '99%',
    improvement: 'Standardized'
  },
  {
    metric: 'After-Hours Availability',
    before: 'None',
    after: '24/7',
    improvement: '∞'
  }
];

export const animatedStats = [
  {
    value: 210,
    suffix: '+',
    label: 'Claims/Month',
    highlight: true
  },
  {
    value: 80,
    suffix: '%',
    label: 'Faster Queries'
  },
  {
    value: 30,
    suffix: 'min',
    label: 'Proposal Time'
  },
  {
    value: 24,
    suffix: '/7',
    label: 'Availability'
  }
];

export default {
  coreMetrics,
  companyProfile,
  aegisValueProposition,
  roiAssumptions,
  transformationMetrics,
  animatedStats
};
