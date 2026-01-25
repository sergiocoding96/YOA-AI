// Content copy from DATA.md - Section 11: Copy Blocks

export const heroContent = {
  headline: 'AI can transform your business. But only if your team actually uses it.',
  subheadline:
    "The companies winning with AI aren't just buying tools — they're building adoption into their DNA. We help you do both.",
  cta: "See what's possible",
}

export const promiseContent = {
  sectionTag: 'The Opportunity',
  headline: 'The potential is real. The gains are massive.',
  transition:
    "The question isn't whether AI can help your business. It's whether you can capture the value.",
  insuranceCallout:
    'In insurance specifically: AI could reduce claims loss-adjusting expenses by 20-25% (Bain & Company), and UK insurer Aviva cut liability assessment time by 23 days using AI models.',
}

export const costContent = {
  sectionTag: 'The Hidden Cost',
  headline: 'YOA is leaving over ₦11 million on the table every year',
  counterLabel: 'Money lost this year to inefficiencies',
  counterSubtext: 'Updating in real time',
  quote:
    'This is not a criticism. These inefficiencies are invisible to most companies. Until now.',
  transition: 'Discover the opportunity',
}

export const realityContent = {
  sectionTag: 'The Reality',
  headline: "But here's what the headlines don't tell you...",
  subheadline:
    "The gap between AI leaders and everyone else is compounding — and it's getting harder to catch up.",
  pullQuote:
    'The gap between AI leaders and laggards grows 40% every year. Which side will you be on?',
}

export const rootCauseContent = {
  sectionTag: 'The Root Cause',
  headline: "The technology isn't failing. The adoption is.",
  transition: "It's not 'Can AI help my business?' It's 'Will my team actually use it?'",
  quotes: [
    {
      text: 'AI often fails not because of the technology, but because of the lack of adoption strategy.',
      source: 'Prosci',
    },
    {
      text: 'Winning with AI is a sociological challenge as much as a technological one.',
      source: 'BCG',
    },
    {
      text: 'The core barrier to scaling is not infrastructure, regulation, or talent. It is learning.',
      source: 'MIT 2025',
    },
  ],
}

export const solutionContent = {
  sectionTag: 'The Solution',
  headline: 'You need more than a tool. You need a transformation partner.',
  keyStat: 'Projects with excellent change management are 7x more likely to achieve success.',
  keyStatSource: 'Prosci',
  differentiator: 'Most consultants stop at Step 4. We know Step 5 is where value is won or lost.',
}

// 5-Stage Methodology
export const methodology = [
  {
    stage: 1,
    name: 'Discover',
    framework: 'SIPOC',
    description: 'Scope the workflows, identify boundaries',
    outcome: 'Clear process map',
    frameworkFull: 'Suppliers, Inputs, Process, Outputs, Customers — high-level process mapping',
  },
  {
    stage: 2,
    name: 'Diagnose',
    framework: 'Value Stream Mapping',
    description: 'Find where time and money is wasted',
    outcome: 'ROI justification',
    frameworkFull: 'Lean methodology for identifying waste and value',
  },
  {
    stage: 3,
    name: 'Understand',
    framework: 'Jobs to Be Done',
    description: 'What are people actually trying to accomplish?',
    outcome: 'Solutions that match real needs',
    frameworkFull: 'Framework for understanding what customers are trying to accomplish',
  },
  {
    stage: 4,
    name: 'Build',
    framework: 'Custom AI/Automation',
    description: 'Design and implement the solution',
    outcome: 'Working system',
    frameworkFull: 'Tailored AI solutions based on discovered needs',
  },
  {
    stage: 5,
    name: 'Adopt',
    framework: 'ADKAR + Kotter',
    description: 'Drive awareness, desire, knowledge, ability, reinforcement',
    outcome: 'Team actually uses it',
    frameworkFull:
      "ADKAR: Awareness, Desire, Knowledge, Ability, Reinforcement. Kotter's 8-Step organizational change.",
  },
]

export const caseStudyContent = {
  sectionTag: 'Case Study',
  intro: "Here's what it looks like when AI adoption is built in from the start.",
  workflowsTag: 'The Workflows We Mapped',
  workflowsHeadline: "We didn't just build a tool. We understood the business first.",
}

export const systemCapabilitiesContent = {
  sectionTag: 'What We Built',
  headline: 'The YOA Claims Knowledge Assistant',
  capabilities: [
    {
      id: 'coverage-verification',
      title: 'Coverage Verification',
      icon: 'Shield',
      query: 'Is generator explosion covered under Fire & Special Perils?',
      response: '30-second response with policy citations',
      tags: ['Instant', 'Cited', 'Accurate'],
    },
    {
      id: 'documentation-guide',
      title: 'Documentation Guide',
      icon: 'FileText',
      query: 'What documents needed for motor accident claim?',
      response: 'Complete checklist with deadlines and tips',
      tags: ['Checklist', 'Deadlines', 'Tips'],
    },
    {
      id: 'negotiation-support',
      title: 'Negotiation Support',
      icon: 'Target',
      query: "Loss Adjuster valued at ₦2M, client estimate ₦3M — what's our position?",
      response: 'Precedents, arguments, counter-strategies',
      tags: ['Precedents', 'Strategy', 'Advocacy'],
      isKeyFeature: true,
    },
    {
      id: 'claims-analytics',
      title: 'Claims Analytics',
      icon: 'BarChart',
      query: 'Which insurers pay fastest for motor?',
      response: 'Pattern detection, insurer behavior, processing trends',
      tags: ['Pattern Detection', 'Proactive Alerts', 'Insights'],
    },
  ],
  realWorldExample: {
    title: 'Real World Example',
    currentState: 'Claims officer spends 20 min researching coverage query',
    afterAutomation: 'Claims officer gets answer in 3 minutes with citations ready',
    timeSaved: '17 min/query × 4 queries/day × 250 days = 283 hours/year per staff member',
    valueSaved: '₦1,415,000+',
  },
}

export const roiContent = {
  sectionTag: 'Calculate Your ROI',
  headline: 'See what this could mean for your business',
  calculatorTitle: 'ROI Calculator - Claims Knowledge Assistant',
  calculatorSubtitle: 'Adjust the values to see your personalized ROI',
}

export const engagementContent = {
  sectionTag: 'How We Work Together',
  headline: 'A partnership, not a project',
  phases: [
    {
      phase: 1,
      name: 'Discovery & Mapping',
      duration: '2-3 weeks',
      deliverables: ['Staff interviews', 'SIPOC analysis', 'Workflow documentation'],
    },
    {
      phase: 2,
      name: 'Solution Design',
      duration: '2 weeks',
      deliverables: ['Knowledge architecture', 'AI system design', 'Adoption plan'],
    },
    {
      phase: 3,
      name: 'Build & Test',
      duration: '4-6 weeks',
      deliverables: ['System development', 'Scenario testing'],
    },
    {
      phase: 4,
      name: 'Adopt & Train',
      duration: '2-4 weeks',
      deliverables: ['ADKAR rollout', 'Training', 'Reinforcement'],
    },
    {
      phase: 5,
      name: 'Ongoing Support',
      duration: 'Monthly',
      deliverables: ['Updates', 'Maintenance', 'Adoption monitoring'],
    },
  ],
}

export const ctaContent = {
  headline: 'Ready to capture the AI gains your competitors are missing?',
  subheadline: 'We become your AI transformation partner — from workflow mapping to full adoption.',
  primaryCta: 'Schedule Discovery Call',
  secondaryCta: 'See the Full YOA Case Study',
}

export const footerContent = {
  pedicel: 'Pedicel Marketing',
  tagline: 'AI Transformation Partners',
  copyright: `© ${new Date().getFullYear()} Pedicel Marketing. All rights reserved.`,
}
