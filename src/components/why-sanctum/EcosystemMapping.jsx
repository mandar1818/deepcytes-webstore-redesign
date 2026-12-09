import { ArrowRight } from 'lucide-react'
import { SANCTUM_MODULES } from '../../data/sanctumData'
import { THREAT_TO_MODULE_MAP } from '../../data/whySanctumData'
import { useStore } from '../../context/useStore'
import { Button, Container, SectionHeading } from '../ui'

/**
 * Hairline-divided mapping from real mobile threat domains to Sanctum Core modules plus bottom CTA.
 */
export function EcosystemMapping() {
  const { navigate } = useStore()

  return (
    <section className="py-16 sm:py-20">
      <Container className="space-y-20">
        <div>
          <SectionHeading
            eyebrow="8 LAYERS. ONE MISSION."
            title="How Sanctum modules map to"
            highlight="real threats."
          />

          <div className="mt-10 divide-y divide-dc-border border-y border-dc-border">
            {THREAT_TO_MODULE_MAP.map((group) => (
              <div
                key={group.threatCategory}
                className="grid items-center gap-6 py-7 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-dc-cyan-bright uppercase">
                    {group.threatCategory}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white">{group.threatHeadline}</h3>
                </div>

                <p className="text-sm leading-relaxed text-dc-text-muted lg:col-span-5">
                  {group.explanation}
                </p>

                <div className="flex flex-wrap gap-2.5 lg:col-span-3 lg:justify-end">
                  {group.modules.map((modName) => {
                    const mod = SANCTUM_MODULES.find(
                      (m) => m.name === modName || m.shortName === modName,
                    )
                    if (!mod) return null
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() =>
                          navigate(mod.id === 'guardient' ? '/guardient' : '/products')
                        }
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-dc-border-bright bg-dc-surface px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-dc-cyan/50 hover:text-dc-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
                      >
                        <img
                          src={mod.image}
                          alt={mod.name}
                          className="h-5 w-5 rounded object-cover"
                        />
                        <span>{mod.shortName || mod.name}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Open Bottom CTA Band */}
        <div className="flex flex-col justify-between gap-8 border-t border-dc-border pt-14 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-dc-cyan-bright uppercase">
              START WITH LAYER 01
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Audit your device with Guardient — completely free.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-dc-text-muted sm:text-base">
              Inspect app risk scores, camera and microphone permissions, and background activity directly on your device.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Button size="lg" variant="primary" onClick={() => navigate('/guardient')}>
              <span>Go to Guardient</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="secondary" onClick={() => navigate('/products')}>
              <span>View All Products</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
