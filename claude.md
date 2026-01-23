# YOA Insurance AI Proposal - Aegis Intelligence

## Project Overview

**Client**: YOA Insurance Brokers
**Product**: Aegis Intelligence - AI-Powered Insurance Knowledge Base System
**Tech Stack**: React 18, Tailwind CSS, Framer Motion, React Router, Recharts
**Agency**: Pedicel Marketing

### About YOA Insurance Brokers
- Nigerian insurance brokerage with ~70 employees across 4 locations
- Premium placed (2019): ₦17.51 billion
- Claims paid (2017-2019): ₦2.80 billion
- First ISO 9001:2015 certified insurance broker in Nigeria
- Key sectors: Oil & Gas, Energy, Marine, Aviation, Manufacturing, Healthcare

### Product Value Proposition
Aegis Intelligence transforms insurance brokering through AI-powered automation:
- **Current capacity**: 100 claims/month
- **With Aegis**: 210+ claims/month (110% increase)
- **Proposal time**: 2 days → 30 minutes (96% reduction)
- **Query resolution**: 75-80% faster
- **Annual value impact**: ₦50-75M

---

## Brand Guidelines

### Color Palette
```css
/* Primary Colors */
--primary-bright: #84BD00;      /* Bright Green - main brand */
--primary-dark: #007B5F;        /* Dark Green - secondary */
--accent: #00D67F;              /* Accent Green */
--neutral: #A2AAAD;             /* Cool Gray - text */
--background: #0a0a0a;          /* Dark background */

/* Usage */
--text-primary: #ffffff;
--text-secondary: #A2AAAD;
--border-subtle: rgba(255, 255, 255, 0.1);
--glass-bg: rgba(255, 255, 255, 0.05);
```

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300 (light), 400 (regular), 500 (medium), 600 (semibold), 700 (bold), 800-900 (black)

### Design System
- **Theme**: Dark glassmorphic with gradient accents
- **Cards**: Glassmorphic with backdrop-blur, subtle borders
- **Buttons**: Gradient glows on primary CTAs
- **Animations**: Float, pulse-slow, gradient-shift, fade-in-up

---

## Key Metrics

| Metric | Before | With Aegis | Improvement |
|--------|--------|------------|-------------|
| Monthly Claims Capacity | 100 | 210+ | +110% |
| Proposal Generation Time | 2 days | 30 min | -96% |
| Knowledge Query Response | Hours | Seconds | ~80% faster |
| Consistency Rate | Variable | 99% | Standardized |
| After-Hours Availability | None | 24/7 | Always on |

---

## Three Pillars of Aegis Intelligence

1. **Sovereign Knowledge Bank**
   - Proprietary data, policies, and expertise unified
   - AI-accessible library with instant recall
   - Zero friction knowledge retrieval

2. **The Proposal Engine**
   - Client-tailored proposals in minutes
   - Maintains brand voice with AI precision
   - Bespoke document generation

3. **Predictive Analytics**
   - AI-suggested coverage mix
   - Client profile analysis
   - Market trends and success patterns

---

## File Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navigation.js       # Fixed nav with mobile menu
│   ├── ScrollProgress.js   # Top progress bar
│   ├── BackToTop.js        # Floating scroll button
│   ├── AnimatedSection.js  # Scroll-triggered wrapper
│   ├── AnimatedCounter.js  # Number animations
│   ├── ROICalculator.js    # Insurance ROI calculator
│   ├── GlassCard.js        # Glassmorphic card
│   ├── GlowButton.js       # Animated CTA button
│   ├── Particles.js        # Background particles
│   └── YOALogo.js          # Winged + Standard logos
├── sections/            # Page sections
│   ├── HeroSection.js
│   ├── BottleneckSection.js
│   ├── TransformationSection.js
│   ├── ThreePillarsSection.js
│   ├── ROISection.js
│   ├── WorkflowsSection.js
│   ├── PricingSection.js
│   ├── HowItWorksSection.js
│   └── CTASection.js
├── pages/               # Route pages
│   ├── HomePage.js
│   └── OpportunitiesPage.js
├── data/                # Static data
│   ├── workflows.js
│   ├── pricing.js
│   ├── opportunities.js
│   └── metrics.js
├── App.js               # Router setup
├── index.js
└── index.css            # Tailwind + custom styles
```

---

## Commands

```bash
# Development
npm start               # Start dev server at localhost:3000

# Build
npm run build           # Production build to /build

# Test
npm test                # Run tests

# Deploy
vercel                  # Deploy to Vercel
```

---

## Source Files

| File | Purpose |
|------|---------|
| `Initial Context/aegis-yoa-complete.jsx` | Design source (787 lines) |
| `Initial Context/YOA_Intelligence_Project_Context.docx` | Business context |
| `Initial Context/YOA_Workflow_Documentation.docx` | Workflow details |

---

## Routes

| Path | Component | Description |
|------|-----------|-------------|
| `/` | HomePage | Main proposal with all sections |
| `/opportunities` | OpportunitiesPage | Future AI solutions upsell |

---

## Dependencies

```json
{
  "react": "^18.x",
  "react-dom": "^18.x",
  "react-router-dom": "^6.x",
  "tailwindcss": "^3.x",
  "framer-motion": "^10.x",
  "react-intersection-observer": "^9.x",
  "react-countup": "^6.x",
  "recharts": "^2.x",
  "lucide-react": "^0.x"
}
```
