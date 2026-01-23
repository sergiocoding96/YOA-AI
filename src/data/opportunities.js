/**
 * YOA Aegis Intelligence - Additional AI Opportunities
 * Future AI solutions to upsell for Phase 2-4 implementation
 */

export const opportunities = [
  {
    id: 'underwriting-assistant',
    title: 'AI-Powered Underwriting Assistant',
    phase: 2,
    icon: 'Scale',
    impact: '60% faster underwriting',
    potentialValue: '₦25M+ annually',
    description: 'Intelligent underwriting support that analyzes risk factors, compares historical data, and provides instant recommendations.',
    features: [
      'Automated risk scoring based on 50+ data points',
      'Historical claims pattern analysis',
      'Real-time premium calculation suggestions',
      'Compliance checklist automation',
      'Exception flagging for senior review'
    ],
    whyNow: 'With your current underwriting taking 3-5 days per complex policy, this assistant could reduce that to same-day decisions for 80% of cases. Your underwriters spend 60% of their time on data gathering—this AI handles that automatically.',
    metrics: {
      currentTime: '3-5 days',
      projectedTime: 'Same day',
      currentAccuracy: '85%',
      projectedAccuracy: '97%'
    }
  },
  {
    id: 'whatsapp-bot',
    title: 'Client Communication Bot',
    phase: 2,
    icon: 'MessageCircle',
    impact: '24/7 support availability',
    potentialValue: '₦15M+ in retention',
    description: 'WhatsApp and web-integrated AI assistant that handles client queries, claim status updates, and policy information requests.',
    features: [
      'WhatsApp Business API integration',
      'Instant claim status checking',
      'Policy document retrieval',
      'Premium payment reminders',
      'Renewal notifications with quotes',
      'Escalation to human agents when needed'
    ],
    whyNow: 'Nigerian clients expect instant responses. Your after-hours inquiry volume is growing 15% monthly. Without 24/7 support, you\'re losing clients to competitors with faster response times.',
    metrics: {
      currentResponseTime: '4-8 hours',
      projectedResponseTime: 'Instant',
      afterHoursCoverage: '0%',
      projectedCoverage: '100%'
    }
  },
  {
    id: 'fraud-detection',
    title: 'Fraud Detection System',
    phase: 3,
    icon: 'ShieldAlert',
    impact: '₦50M+ fraud prevention',
    potentialValue: '₦50M+ annually',
    description: 'Machine learning system that identifies suspicious claims patterns, document inconsistencies, and potential fraud indicators.',
    features: [
      'Real-time claim anomaly detection',
      'Document authenticity verification',
      'Network analysis for staged accidents',
      'Historical fraud pattern matching',
      'Risk scoring for each claim',
      'Automated SIU referral recommendations'
    ],
    whyNow: 'Insurance fraud in Nigeria costs the industry ₦200B+ annually. Your current manual review catches approximately 30% of fraudulent claims. AI detection can identify 85%+ of fraud patterns before payout.',
    metrics: {
      currentDetectionRate: '30%',
      projectedDetectionRate: '85%',
      avgFraudLoss: '₦2.5M/case',
      expectedPrevention: '20+ cases/year'
    }
  },
  {
    id: 'renewal-prediction',
    title: 'Renewal Prediction Engine',
    phase: 3,
    icon: 'TrendingUp',
    impact: '25% higher renewal rate',
    potentialValue: '₦30M+ in retained premiums',
    description: 'Predictive analytics that identifies clients at risk of non-renewal and recommends retention strategies.',
    features: [
      'Churn risk scoring for each policy',
      'Optimal contact timing predictions',
      'Personalized retention offer suggestions',
      'Competitor pricing intelligence',
      'Client sentiment analysis',
      'Automated renewal campaign triggers'
    ],
    whyNow: 'Your current renewal rate is 72%. Industry leaders achieve 85%+. A 10% improvement in renewal represents ₦30M+ in annual premium retention. Early intervention on at-risk accounts is key.',
    metrics: {
      currentRenewalRate: '72%',
      projectedRenewalRate: '85%+',
      avgPolicyValue: '₦1.2M',
      retentionImpact: '₦30M+ annually'
    }
  },
  {
    id: 'document-ocr',
    title: 'Document OCR & Processing',
    phase: 2,
    icon: 'FileSearch',
    impact: '90% less data entry',
    potentialValue: '₦10M+ in labor savings',
    description: 'Intelligent document processing that extracts data from policies, claims forms, and supporting documents automatically.',
    features: [
      'Multi-format document parsing (PDF, images, scans)',
      'Automatic data field extraction',
      'Validation against existing records',
      'Integration with policy management system',
      'Handwritten text recognition',
      'Missing information flagging'
    ],
    whyNow: 'Your team spends 4+ hours daily on manual data entry from documents. This is error-prone (8% error rate) and prevents staff from higher-value activities. AI processing achieves 99.5% accuracy.',
    metrics: {
      currentEntryTime: '4+ hours/day',
      projectedEntryTime: '30 min review',
      currentErrorRate: '8%',
      projectedErrorRate: '0.5%'
    }
  },
  {
    id: 'market-intelligence',
    title: 'Market Intelligence Dashboard',
    phase: 4,
    icon: 'BarChart3',
    impact: 'Data-driven strategy',
    potentialValue: 'Strategic advantage',
    description: 'Comprehensive analytics dashboard providing competitive intelligence, market trends, and strategic insights.',
    features: [
      'Competitor pricing monitoring',
      'Market share analysis',
      'Product performance analytics',
      'Regional opportunity mapping',
      'Loss ratio trend analysis',
      'Executive decision support'
    ],
    whyNow: 'Strategic decisions are currently based on quarterly reports that are 2-3 weeks old. Real-time market intelligence enables faster response to market changes and competitive moves.',
    metrics: {
      currentReportFrequency: 'Quarterly',
      projectedFrequency: 'Real-time',
      decisionLatency: '2-3 weeks',
      projectedLatency: 'Same day'
    }
  }
];

export const phaseDescriptions = {
  2: {
    name: 'Phase 2: Enhancement',
    timeline: 'Q2-Q3 2025',
    description: 'Build on Aegis foundation with client-facing and document processing capabilities.'
  },
  3: {
    name: 'Phase 3: Intelligence',
    timeline: 'Q4 2025',
    description: 'Advanced analytics, fraud detection, and predictive capabilities.'
  },
  4: {
    name: 'Phase 4: Strategic',
    timeline: 'Q1 2026',
    description: 'Enterprise-wide intelligence and strategic decision support.'
  }
};

export const totalPotentialValue = '₦130M+';

export default { opportunities, phaseDescriptions, totalPotentialValue };
