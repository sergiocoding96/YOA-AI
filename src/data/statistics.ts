// Statistics with sources from DATA.md

export interface Statistic {
  value: string | number
  label: string
  description?: string
  source: string
  year: number | string
}

// Section 1: The Promise (Dream State)
export const promiseStats: Statistic[] = [
  {
    value: '4.8x',
    label: 'Productivity Growth',
    description: 'Industries with AI adoption vs global average',
    source: 'BCG/McKinsey',
    year: 2025,
  },
  {
    value: '3x',
    label: 'Revenue Per Employee',
    description: 'High AI exposure sectors',
    source: 'BCG',
    year: 2025,
  },
  {
    value: '26-55%',
    label: 'Productivity Gains',
    description: 'Organizations implementing effectively',
    source: 'Multiple',
    year: 2025,
  },
  {
    value: '$3.70',
    label: 'ROI Per Dollar',
    description: 'Average return on AI investment',
    source: 'Industry research',
    year: 2025,
  },
]

export const insuranceStats: Statistic[] = [
  {
    value: '20-25%',
    label: 'Claims Cost Reduction',
    description: 'Claims loss-adjusting expense reduction',
    source: 'Bain & Company',
    year: 2025,
  },
  {
    value: '23 days',
    label: 'Time Reduction',
    description: 'Aviva liability assessment time reduction',
    source: 'Case study',
    year: 2025,
  },
  {
    value: '35%',
    label: 'Time Searching',
    description: 'Staff time spent searching for information',
    source: 'Industry research',
    year: 2025,
  },
]

// Technology Adoption Speed Data
export const adoptionSpeedData = [
  { name: 'Internet', period: '1995-2005', yearsTo50: 10, color: '#A2AAAD' },
  { name: 'Mobile', period: '2007-2015', yearsTo50: 8, color: '#00A86B' },
  { name: 'Cloud', period: '2010-2020', yearsTo50: 10, color: '#007B5F' },
  { name: 'AI', period: '2024-2026', yearsTo50: 2.5, color: '#84BD00', highlight: true },
]

export const adoptionStatsRow: Statistic[] = [
  {
    value: '72%',
    label: 'Increased Productivity',
    description: 'Of companies adopting AI see increased productivity',
    source: 'McKinsey',
    year: 2024,
  },
  {
    value: '40%',
    label: 'Gap Growth',
    description: 'Gap between leaders and laggards grows each year',
    source: 'Gartner',
    year: 2024,
  },
  {
    value: '36.6%',
    label: 'CAGR',
    description: 'CAGR of the AI automation market',
    source: 'MarketsandMarkets',
    year: 2024,
  },
]

// Section 2: The Cost (YOA-Specific)
export const costBreakdown = {
  totalAnnual: 28800000, // ₦28.8 million
  perDay: 115200,
  perHour: 14400,
  perMinute: 240,
  perSecond: 4,
  categories: [
    {
      name: 'Senior Staff Interruptions',
      annual: 12300000,
      description: '10-15 queries/day at 10 min each',
      color: '#007B5F',
    },
    {
      name: 'Information Retrieval Time',
      annual: 7300000,
      description: '35% of workday searching',
      color: '#84BD00',
    },
    {
      name: 'Delayed Claims Processing',
      annual: 5400000,
      description: 'Slower throughput, client waiting',
      color: '#00A86B',
    },
    {
      name: 'Knowledge Loss Risk',
      annual: 3800000,
      description: 'When experienced staff leave',
      color: '#A2AAAD',
    },
  ],
}

// Section 3: The Reality (Failure Stats)
export const failureStats: Statistic[] = [
  {
    value: '70-85%',
    label: 'Failure Rate',
    description: 'AI initiative failure rate',
    source: 'S&P Global',
    year: 2025,
  },
  {
    value: '42%',
    label: 'Abandonment',
    description: 'Companies abandoning AI initiatives (up from 17%)',
    source: 'S&P Global',
    year: 2025,
  },
  {
    value: '5%',
    label: 'Generating Value',
    description: 'Only 5% generating substantial value',
    source: 'BCG',
    year: 2025,
  },
  {
    value: '$2.3T',
    label: 'Lost Annually',
    description: 'Cost of failed transformations globally',
    source: 'Gartner',
    year: 2025,
  },
]

export const wideningGapData = {
  leaders: {
    percentage: 5,
    traits: [
      'Generating substantial value at scale',
      '26% more IT spend planned',
      '64% more AI budget allocation',
      'Compounding advantage',
    ],
  },
  laggards: {
    percentage: 95,
    traits: [
      '70-85% failing to meet outcomes',
      '42% abandoning initiatives',
      'Stuck in pilot purgatory',
      'Falling further behind',
    ],
  },
}

// Section 4: Root Cause (Human Factors)
export const humanFactorsStats = {
  totalHumanFactors: 63, // 63% of AI challenges
  breakdown: [
    { factor: 'Insufficient training', percentage: 38 },
    { factor: 'Fear and lack of understanding', percentage: 29 },
    { factor: 'Job displacement fears', percentage: 29 },
    { factor: 'Governance/compliance concerns', percentage: 22 },
    { factor: 'Security/privacy concerns', percentage: 13 },
  ],
  source: 'Prosci',
  year: 2025,
}

export const trustGapData = {
  levels: [
    { role: 'Executives', score: 1.09 },
    { role: 'Team Leaders', score: 0.7 },
    { role: 'Frontline Workers', score: 0.33 },
  ],
  scale: { min: -2, max: 2 },
  source: 'Prosci',
  year: 2025,
}

export const workflowRedesignStat: Statistic = {
  value: '3x',
  label: 'More Likely',
  description: 'High performers are 3x more likely to redesign workflows BEFORE deploying AI',
  source: 'McKinsey',
  year: 2025,
}

// Section 5: The Solution (Methodology)
export const successStats: Statistic[] = [
  {
    value: '7x',
    label: 'More Likely',
    description: 'Projects with excellent change management success rate',
    source: 'Prosci',
    year: 2025,
  },
  {
    value: '450%',
    label: 'Adoption Increase',
    description: 'Microsoft adoption increase after Prosci methodology',
    source: 'Prosci case study',
    year: 2025,
  },
]

// Section 9: Business Impact Numbers
export const businessImpactData = {
  before: {
    coverageQueryTime: '15-20 min',
    seniorInterruptions: '10-15/day',
    monthlyClaimsCapacity: 100,
    annualRevenueCapacity: 'Baseline',
  },
  after: {
    coverageQueryTime: '3-5 min',
    seniorInterruptions: '2-4/day',
    monthlyClaimsCapacity: '130-140',
    annualRevenueCapacity: '+₦48-75M',
  },
  improvements: {
    queryTimeReduction: '75-80%',
    interruptionsReduction: '70-80%',
    capacityIncrease: '30-40%',
    seniorTimeRecovered: '25-40 hrs/month',
  },
}

// ROI Calculator Defaults
export const roiCalculatorDefaults = {
  claimsPerMonth: { default: 100, min: 50, max: 500 },
  queriesPerClaim: { default: 3, min: 1, max: 10 },
  currentQueryTime: { default: 20, min: 10, max: 45 },
  newQueryTime: { default: 4, min: 2, max: 8 },
  seniorHourlyRate: { default: 5000, min: 2000, max: 15000 },
  juniorStaffCount: { default: 3, min: 1, max: 20 },
  implementationCost: 15000000, // ₦15 million
}

// Format Naira currency
export const formatNaira = (amount: number): string => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

// Format percentage
export const formatPercentage = (value: number): string => {
  return `${value}%`
}

// Convenience aliases for section-based imports
export const rootCauseStats = {
  humanFactors: humanFactorsStats,
  trustGap: trustGapData,
  workflowRedesign: workflowRedesignStat,
}

export const solutionStats = {
  success: successStats,
  keyStat: successStats[0], // 7x more likely stat
}
