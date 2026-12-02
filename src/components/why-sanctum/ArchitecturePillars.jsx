import { Cpu, EyeOff, Layers, ShieldCheck } from 'lucide-react'
import { WHY_SANCTUM_PRINCIPLES } from '../../data/whySanctumData'
import { Card, Container, SectionHeading } from '../ui'

const principleIcons = {
  'local-first': Cpu,
  'zero-tracking': EyeOff,
  'sandboxed-controls': Layers,
  'fail-closed': ShieldCheck,
}

/**
 * Verified architectural principles underlying Sanctum Core and Guardient.
 */
export function ArchitecturePillars() {
  return (
    <section className="border-b border-dc-border/70 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="ARCHITECTURAL PRINCIPLES"
          title="Privacy by"
          highlight="execution."
          subtitle="Built so security inspection stays on your hardware without trading personal telemetry for protection."
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_SANCTUM_PRINCIPLES.map((item) => {
            const Icon = principleIcons[item.id] || ShieldCheck
            return (
              <Card key={item.id} variant="default" interactive className="p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-dc-cyan/30 bg-dc-cyan/10 text-dc-cyan-bright">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dc-text-muted">
                  {item.description}
                </p>
              </Card>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
