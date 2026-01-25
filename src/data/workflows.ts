// Workflow data from DATA.md and YOA_Workflow_Documentation.docx

export interface WorkflowStep {
  step: number
  action: string
  owner: string
  documents?: string
  notes?: string
}

export interface Workflow {
  id: string
  title: string
  summary: string
  steps: WorkflowStep[]
  knowledgeBottleneck: string
  aiSolution: string
  keyInsight?: string
  defaultOpen?: boolean
}

export const workflows: Workflow[] = [
  {
    id: 'broker-value',
    title: 'Broker Value Proposition',
    summary:
      'YOA acts as intermediary between clients and underwriters, providing range of options, better rates, client advocacy during claims, and coverage adequacy through business review.',
    steps: [
      { step: 1, action: 'Client approaches YOA with insurance needs', owner: 'Client' },
      { step: 2, action: 'YOA assesses risk profile and requirements', owner: 'YOA' },
      { step: 3, action: 'YOA sources quotes from multiple underwriters', owner: 'YOA' },
      { step: 4, action: 'YOA presents options with recommendations', owner: 'YOA' },
      { step: 5, action: 'Client selects preferred option', owner: 'Client' },
    ],
    knowledgeBottleneck:
      'Brokers need deep product knowledge across multiple insurers to provide best advice.',
    aiSolution:
      'Instant access to coverage comparisons, policy wordings, and recommendation engine.',
  },
  {
    id: 'premium-payment',
    title: 'Premium Payment & Policy Initiation',
    summary:
      "The process from client payment to policy activation, highlighting YOA's trust-based relationship with underwriters.",
    steps: [
      { step: 1, action: 'Client makes premium payment to YOA', owner: 'Client' },
      { step: 2, action: 'YOA receives payment, issues receipt/confirmation', owner: 'YOA' },
      { step: 3, action: 'YOA sends credit note to underwriter confirming payment', owner: 'YOA' },
      {
        step: 4,
        action: 'Underwriter initiates policy based on credit note',
        owner: 'Underwriter',
      },
      { step: 5, action: 'YOA deducts commission from premium', owner: 'YOA' },
      { step: 6, action: 'YOA remits balance to underwriter (~30 days)', owner: 'YOA' },
    ],
    knowledgeBottleneck:
      'Tracking payment status and policy activation across multiple clients and underwriters.',
    aiSolution: 'Automated status tracking, payment confirmations, and deadline alerts.',
    keyInsight: 'Policy activated BEFORE YOA pays underwriter. Trust-based system.',
  },
  {
    id: 'policy-review',
    title: 'Policy Review Process',
    summary:
      'Annual reviews or reviews triggered by significant business changes ensure coverage remains adequate.',
    steps: [
      {
        step: 1,
        action: 'Identify review trigger (annual or business change)',
        owner: 'Client/YOA',
      },
      { step: 2, action: 'Assess current assets, operations, risk', owner: 'YOA' },
      { step: 3, action: 'Compare coverage against actual risk', owner: 'YOA' },
      { step: 4, action: 'Recommend adjustments', owner: 'YOA' },
      { step: 5, action: 'Re-negotiate with underwriter if needed', owner: 'YOA' },
      { step: 6, action: 'Issue endorsed policy', owner: 'Underwriter' },
    ],
    knowledgeBottleneck:
      'Identifying coverage gaps requires deep knowledge of policy wordings and client operations.',
    aiSolution: 'Automated review reminders, coverage gap analysis, and recommendation engine.',
  },
  {
    id: 'claims-motor-property',
    title: 'Claims Process (Motor/Property)',
    summary:
      "The detailed 15-step claims process for motor and property claims, highlighting YOA's critical role in client advocacy during loss adjuster negotiations.",
    steps: [
      {
        step: 1,
        action: 'Client notifies YOA of incident via email',
        owner: 'Client',
        documents: 'Initial notification',
      },
      { step: 2, action: 'YOA sends claim form to client', owner: 'YOA', documents: 'Claim form' },
      {
        step: 3,
        action: 'Client completes form with details',
        owner: 'Client',
        documents: 'Completed form',
      },
      {
        step: 4,
        action: 'Client provides supporting documents',
        owner: 'Client',
        documents: 'Police report, photos, estimates',
      },
      {
        step: 5,
        action: 'YOA presents claim to underwriter',
        owner: 'YOA',
        documents: 'Form + documents',
      },
      {
        step: 6,
        action: 'Underwriter reviews claim',
        owner: 'Underwriter',
        documents: 'Initial assessment',
      },
      {
        step: 7,
        action: 'Underwriter appoints Loss Adjuster',
        owner: 'Underwriter',
        documents: 'Assignment',
      },
      {
        step: 8,
        action: 'Loss Adjuster inspects damage',
        owner: 'Loss Adjuster',
        documents: 'Report with valuation',
      },
      {
        step: 9,
        action: 'Negotiation: Adjuster vs client estimate',
        owner: 'YOA + Adjuster',
        documents: 'Back-and-forth',
      },
      {
        step: 10,
        action: 'YOA advocates for client',
        owner: 'YOA',
        documents: 'Counter-arguments',
      },
      {
        step: 11,
        action: 'Agreement reached on amount',
        owner: 'All',
        documents: 'Settlement figure',
      },
      {
        step: 12,
        action: 'Underwriter issues Discharge Voucher',
        owner: 'Underwriter',
        documents: 'DV document',
      },
      {
        step: 13,
        action: 'Client completes bank details form',
        owner: 'Client',
        documents: 'Payment instruction',
      },
      {
        step: 14,
        action: 'Underwriter processes payment',
        owner: 'Underwriter',
        documents: 'Payment/authorization',
      },
      { step: 15, action: 'Claim closed', owner: 'YOA', documents: 'File closure' },
    ],
    knowledgeBottleneck:
      'Negotiation with Loss Adjusters requires knowledge of precedents, policy wordings, and argumentation strategies.',
    aiSolution:
      'Coverage verification, documentation requirements, negotiation support, precedent lookup.',
    keyInsight:
      "Loss Adjusters work for the underwriter — their aim is to REDUCE the claimed amount. YOA's role is to push back for fair settlement. This negotiation requires deep expertise.",
    defaultOpen: true,
  },
  {
    id: 'health-claims',
    title: 'Health Insurance Claims',
    summary:
      'The process for health insurance claims, which often involve upfront payment by client and reimbursement up to policy limits.',
    steps: [
      { step: 1, action: 'Client receives medical treatment', owner: 'Client' },
      {
        step: 2,
        action: 'Client pays upfront (if required)',
        owner: 'Client',
        notes: 'Policy-dependent',
      },
      { step: 3, action: 'Client collects receipts', owner: 'Client', notes: 'Critical' },
      {
        step: 4,
        action: 'Client submits claim + receipts',
        owner: 'Client',
        documents: 'Form + receipts',
      },
      { step: 5, action: 'YOA presents to underwriter/HMO', owner: 'YOA' },
      {
        step: 6,
        action: 'Underwriter checks against policy limits',
        owner: 'Underwriter',
        notes: 'Per-treatment limits',
      },
      { step: 7, action: 'Underwriter pays up to limit', owner: 'Underwriter' },
      { step: 8, action: 'Client bears excess', owner: 'Client', notes: 'Out-of-pocket' },
    ],
    knowledgeBottleneck:
      'Understanding per-treatment limits across different health plans and HMOs.',
    aiSolution: 'Instant policy limit lookup, document checklist, coverage verification.',
    keyInsight:
      'Example: Test costs ₦200,000, policy limit ₦100,000 → Underwriter pays ₦100,000, client pays ₦100,000.',
  },
]

// YOA Client Profile
export const yoaProfile = {
  company: 'YOA Insurance Brokers',
  distinction: "Nigeria's first ISO 9001:2015 certified insurance broker",
  entities: [
    'YOA Insurance Brokers',
    'YOA Reinsurance Brokers',
    'YOA Consulting',
    'Yinka Omilani & Associates Loss Adjusters',
  ],
  leadership: [
    { name: 'Enitan Solarin', role: 'MD' },
    { name: 'Peter Adeogun', role: 'ED' },
    { name: 'Bolanle Anjorin', role: 'CMO' },
    { name: 'Ladi Oyekan', role: 'CRO' },
    { name: 'Idowu Alege', role: 'AGM Claims' },
  ],
}

// The Problem Stats
export const problemStats = {
  timeSearching: '35% of staff time spent searching for information',
  dailyInterruptions: 'Senior staff interrupted 10-15 times daily',
  knowledgeTrapped: 'Knowledge trapped in heads of experienced staff',
  queryTime: 'Coverage queries take 15-20 minutes each',
  monthlyQueries: '3-4 queries per claim × 100 claims/month = 300-400 queries',
  seniorTimeDiverted: 'Senior staff time diverted: 37-55 hours/month',
}

// The Solution Features
export const solutionFeatures = [
  'Knowledge Bank (policy wordings, precedents, documentation)',
  'Chat Interface (natural language queries)',
  'Source Citations (policy document links)',
  'Escalation Flags (when to involve human)',
  'Confidence Scoring (answer reliability)',
]

// Our Process
export const processSteps = [
  'Staff interviews conducted',
  '5 core workflows mapped',
  'Knowledge bottlenecks identified',
  'Solution architecture designed',
  'Adoption plan created',
]
