import { FloatingGlassCarousel } from '../components/home/FloatingGlassCarousel'
import { HeroSection } from '../components/home/HeroSection'
import { SanctumCoreSection } from '../components/home/SanctumCoreSection'
import { ThreatRealitySection } from '../components/home/ThreatRealitySection'
import { FaqSection } from '../components/shared/FaqSection'

/**
 * Redesigned DeepCytes Webstore Homepage featuring 3D hardware monolith, threat reality simulation, Sanctum Core 3D architecture, compact floating 3D glass carousel, and FAQ.
 */
export function HomePage() {
  return (
    <>
      <HeroSection />
      <ThreatRealitySection />
      <SanctumCoreSection />
      <FloatingGlassCarousel />
      <FaqSection />
    </>
  )
}
