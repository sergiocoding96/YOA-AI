import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/hero'
import { PromiseSection } from '@/components/promise'
import { CostSection } from '@/components/cost'
import { RealitySection } from '@/components/reality'
import { RootCauseSection } from '@/components/root-cause'
import { SolutionSection } from '@/components/solution'
import { CaseStudyCards } from '@/components/case-studies'
import { EngagementSection } from '@/components/engagement'

export function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />

      <main>
        {/* Section 1: Hero - Dream State */}
        <HeroSection />

        {/* Section 2: The Promise - AI Opportunity */}
        <PromiseSection />

        {/* Section 3: The Cost - YOA-Specific Pain */}
        <CostSection />

        {/* Section 4: The Reality - Failure Statistics */}
        <RealitySection />

        {/* Section 5: Root Cause - Human Factors */}
        <RootCauseSection />

        {/* Section 6: The Solution - Our Methodology */}
        <SolutionSection />

        {/* Section 7: Our Work - Case Study Preview Cards */}
        <CaseStudyCards />

        {/* Section 8: Engagement - How We Work */}
        <EngagementSection />
      </main>

      <Footer />
    </div>
  )
}

export default HomePage
