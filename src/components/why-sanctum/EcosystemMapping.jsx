import { ArrowRight, ShieldCheck } from 'lucide-react'
import { SANCTUM_MODULES } from '../../data/sanctumData'
import { THREAT_TO_MODULE_MAP } from '../../data/whySanctumData'
import { useStore } from '../../context/useStore'
import { Badge, Button, Card, Container, SectionHeading } from '../ui'

/**
 * Maps real mobile threat domains to Sanctum Core modules and directs users to Guardient or Products.
 */
export function EcosystemMapping() {
  const { navigate } = useStore()

  return (
    <section className="py-16 sm:py-20">
      <Container className="space-y-14">
        <div>
          <SectionHeading
            eyebrow="8 LAYERS. ONE MISSION."
            title="How Sanctum modules map to"
            highlight="real threats."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {THREAT_TO_MODULE_MAP.map((group) => (
              <Card key={group.threatCategory} variant="elevated" className="p-6">
                <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-dc-cyan-bright uppercase">
                  {group.threatCategory}
                </p>
                <h3 className="mt-1.5 text-lg font-bold text-white">{group.threatHeadline}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dc-text-muted">
                  {group.explanation}
                </p>

                <div className="mt-5 flex flex-wrap gap-2.5 border-t border-dc-border pt-4">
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
                        className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dc-border-bright bg-dc-surface px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-dc-cyan/50 hover:text-dc-cyan-bright"
                      >
                        <img
                          src={mod.image}
                          alt={mod.name}
                          className="h-5 w-5 rounded-md object-cover"
                        />
                        <span>{mod.shortName || mod.name}</span>
                      </button>
                    )
                  })}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <Card
          variant="accent"
          className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center"
        >
          <div className="max-w-xl">
            <Badge icon={ShieldCheck} className="mb-3">
              START WITH LAYER 01
            </Badge>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Audit your device with Guardient — completely free.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-dc-text-muted sm:text-base">
              Inspect app risk scores, camera and microphone permissions, and background activity directly on your device.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg" variant="primary" onClick={() => navigate('/guardient')}>
              <span>Go to Guardient</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="secondary" onClick={() => navigate('/products')}>
              <span>View All Products</span>
            </Button>
          </div>
        </Card>
      </Container>
    </section>
  )
}
