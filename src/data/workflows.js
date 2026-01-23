import { FileText, Search, Calculator, ClipboardCheck, Send, UserCheck, DollarSign, Shield, AlertTriangle, CheckCircle } from 'lucide-react';

/**
 * YOA Insurance Workflow Data
 * Based on YOA_Workflow_Documentation.docx
 */

export const workflows = [
  {
    id: 'claims-motor-property',
    title: 'Motor/Property Claims',
    description: 'End-to-end claims processing for motor and property insurance',
    steps: [
      {
        step: 1,
        title: 'Claim Notification Receipt',
        description: 'Client submits claim notification with incident details',
        icon: FileText,
        aiAutomated: false,
        aiEnhanced: true,
        aiNote: 'Auto-extraction of key claim data from documents'
      },
      {
        step: 2,
        title: 'Initial Assessment',
        description: 'Review claim validity and coverage verification',
        icon: Search,
        aiAutomated: false,
        aiEnhanced: true,
        aiNote: 'Instant policy lookup and coverage confirmation'
      },
      {
        step: 3,
        title: 'Document Collection',
        description: 'Gather supporting documents (photos, reports, receipts)',
        icon: ClipboardCheck,
        aiAutomated: false,
        aiEnhanced: true,
        aiNote: 'Smart document checklist generation'
      },
      {
        step: 4,
        title: 'Claim Valuation',
        description: 'Calculate claim value based on policy terms',
        icon: Calculator,
        aiAutomated: true,
        aiNote: 'Automated damage assessment and valuation'
      },
      {
        step: 5,
        title: 'Insurer Submission',
        description: 'Submit claim package to underwriter',
        icon: Send,
        aiAutomated: true,
        aiNote: 'Auto-generated claim submission with all required data'
      },
      {
        step: 6,
        title: 'Follow-up & Tracking',
        description: 'Monitor claim progress with insurer',
        icon: Search,
        aiAutomated: true,
        aiNote: 'Automated status updates and reminders'
      },
      {
        step: 7,
        title: 'Settlement Processing',
        description: 'Process approved settlement to client',
        icon: DollarSign,
        aiAutomated: false,
        aiEnhanced: true,
        aiNote: 'Settlement verification and payment tracking'
      }
    ],
    currentTime: '5-7 days',
    aegisTime: '2-3 days',
    improvement: '60% faster'
  },
  {
    id: 'health-claims',
    title: 'Health Insurance Claims',
    description: 'Medical claims processing and pre-authorization',
    steps: [
      {
        step: 1,
        title: 'Pre-Authorization Request',
        description: 'Hospital/client requests treatment approval',
        icon: Shield,
        aiAutomated: false,
        aiEnhanced: true,
        aiNote: 'Instant policy benefit verification'
      },
      {
        step: 2,
        title: 'Benefit Verification',
        description: 'Check coverage limits and exclusions',
        icon: Search,
        aiAutomated: true,
        aiNote: 'Real-time coverage analysis'
      },
      {
        step: 3,
        title: 'Medical Review',
        description: 'Assess treatment appropriateness',
        icon: ClipboardCheck,
        aiAutomated: false,
        aiEnhanced: true,
        aiNote: 'AI-suggested treatment code matching'
      },
      {
        step: 4,
        title: 'Authorization Decision',
        description: 'Issue approval or request more info',
        icon: CheckCircle,
        aiAutomated: true,
        aiNote: 'Auto-approval for routine procedures'
      },
      {
        step: 5,
        title: 'Claim Settlement',
        description: 'Process provider payment',
        icon: DollarSign,
        aiAutomated: false,
        aiEnhanced: true,
        aiNote: 'Automated invoice reconciliation'
      }
    ],
    currentTime: '24-48 hours',
    aegisTime: '2-4 hours',
    improvement: '90% faster'
  },
  {
    id: 'policy-review',
    title: 'Policy Review Process',
    description: 'Annual policy review and renewal recommendation',
    steps: [
      {
        step: 1,
        title: 'Portfolio Analysis',
        description: 'Review client\'s current coverage portfolio',
        icon: Search,
        aiAutomated: true,
        aiNote: 'Comprehensive gap analysis'
      },
      {
        step: 2,
        title: 'Risk Assessment',
        description: 'Evaluate changes in client risk profile',
        icon: AlertTriangle,
        aiAutomated: true,
        aiNote: 'Predictive risk scoring'
      },
      {
        step: 3,
        title: 'Market Comparison',
        description: 'Compare available products and rates',
        icon: Calculator,
        aiAutomated: true,
        aiNote: 'Instant multi-insurer quotes'
      },
      {
        step: 4,
        title: 'Recommendation Generation',
        description: 'Create tailored coverage recommendations',
        icon: FileText,
        aiAutomated: true,
        aiNote: 'AI-generated personalized proposals'
      },
      {
        step: 5,
        title: 'Client Presentation',
        description: 'Present findings and recommendations',
        icon: UserCheck,
        aiAutomated: false,
        aiEnhanced: true,
        aiNote: 'Auto-generated presentation decks'
      }
    ],
    currentTime: '2-3 days',
    aegisTime: '2-4 hours',
    improvement: '85% faster'
  },
  {
    id: 'new-business',
    title: 'New Business Acquisition',
    description: 'Prospect qualification to policy placement',
    steps: [
      {
        step: 1,
        title: 'Lead Qualification',
        description: 'Assess prospect fit and potential',
        icon: UserCheck,
        aiAutomated: true,
        aiNote: 'Predictive lead scoring'
      },
      {
        step: 2,
        title: 'Needs Analysis',
        description: 'Discover client insurance requirements',
        icon: Search,
        aiAutomated: false,
        aiEnhanced: true,
        aiNote: 'Smart questionnaire generation'
      },
      {
        step: 3,
        title: 'Proposal Generation',
        description: 'Create tailored insurance proposal',
        icon: FileText,
        aiAutomated: true,
        aiNote: 'AI-generated proposals in 30 min'
      },
      {
        step: 4,
        title: 'Quote Sourcing',
        description: 'Obtain quotes from multiple insurers',
        icon: Calculator,
        aiAutomated: true,
        aiNote: 'Automated RFQ distribution'
      },
      {
        step: 5,
        title: 'Presentation & Negotiation',
        description: 'Present options and negotiate terms',
        icon: UserCheck,
        aiAutomated: false,
        aiEnhanced: true,
        aiNote: 'AI-powered objection handling'
      },
      {
        step: 6,
        title: 'Policy Placement',
        description: 'Complete policy documentation',
        icon: Shield,
        aiAutomated: false,
        aiEnhanced: true,
        aiNote: 'Automated document preparation'
      }
    ],
    currentTime: '1-2 weeks',
    aegisTime: '2-3 days',
    improvement: '75% faster'
  }
];

export default workflows;
