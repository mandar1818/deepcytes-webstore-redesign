import { ArchitecturePillars } from '../components/why-sanctum/ArchitecturePillars'
import { EcosystemMapping } from '../components/why-sanctum/EcosystemMapping'
import { ThreatDeepDive } from '../components/why-sanctum/ThreatDeepDive'
import { WhySanctumHero } from '../components/why-sanctum/WhySanctumHero'

/**
 * Dedicated Why Sanctum philosophy and threat defense page (/why-sanctum).
 */
export function WhySanctumPage() {
  return (
    <>
      <WhySanctumHero />
      <ThreatDeepDive />
      <ArchitecturePillars />
      <EcosystemMapping />
    </>
  )
}
