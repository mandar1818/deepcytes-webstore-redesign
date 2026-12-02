import { EcosystemSection } from '../components/home/EcosystemSection'
import { HeroSection } from '../components/home/HeroSection'
import { ThreatRealitySection } from '../components/home/ThreatRealitySection'

/**
 * Redesigned DeepCytes Webstore Homepage.
 */
export function HomePage() {
  return (
    <>
      <HeroSection />
      <ThreatRealitySection />
      <EcosystemSection />
    </>
  )
}
