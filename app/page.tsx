import { Hero } from '@/components/landing/Hero'
import { ProblemSection } from '@/components/landing/ProblemSection'
import { MarketSection } from '@/components/landing/MarketSection'
import { SolutionStrip } from '@/components/landing/SolutionStrip'
import { PricingPreview } from '@/components/landing/PricingPreview'
import { FooterCTA } from '@/components/landing/FooterCTA'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProblemSection />
      <MarketSection />
      <SolutionStrip />
      <PricingPreview />
      <FooterCTA />
    </main>
  )
}
