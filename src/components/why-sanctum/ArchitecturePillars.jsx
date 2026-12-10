import { motion } from 'framer-motion'
import { Cpu, EyeOff, Layers, ShieldCheck } from 'lucide-react'
import { WHY_SANCTUM_PRINCIPLES } from '../../data/whySanctumData'
import { Container, SectionHeading } from '../ui'

const principleIcons = {
  'local-first': Cpu,
  'zero-tracking': EyeOff,
  'sandboxed-controls': Layers,
  'fail-closed': ShieldCheck,
}

/**
 * Asymmetric numbered architectural defense spine presenting verified Sanctum Core execution principles.
 */
export function ArchitecturePillars() {
  return (
    <section className="border-b border-dc-border/70 py-16 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="ARCHITECTURAL PRINCIPLES"
              title="Privacy by"
              highlight="execution."
              subtitle="Built so security inspection stays on your hardware without trading personal telemetry for protection."
            />

            <div className="mt-8 hidden border-l-2 border-dc-cyan/40 pl-4 lg:block">
              <p className="font-mono text-xs tracking-wider text-dc-cyan-bright uppercase">
                ON-DEVICE EXECUTION MODEL
              </p>
              <p className="mt-2 text-sm leading-relaxed text-dc-text-muted">
                Four structural safeguards govern every Sanctum module—eliminating mandatory cloud dependency before code ever inspects an app.
              </p>
            </div>
          </div>

          {/* Right Layered Numbered Defense Spine */}
          <div className="relative space-y-6 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 bottom-4 left-5 hidden w-px bg-gradient-to-b from-dc-cyan-bright/50 via-dc-blue/35 to-transparent sm:block"
            />

            {WHY_SANCTUM_PRINCIPLES.map((item, idx) => {
              const Icon = principleIcons[item.id] || ShieldCheck
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.25, delay: idx * 0.04 }}
                  className="group relative flex items-start gap-5 sm:pl-14"
                >
                  <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-dc-border-bright bg-dc-bg font-mono text-xs font-semibold text-dc-cyan-bright transition-colors group-hover:border-dc-cyan/60 sm:absolute sm:top-0 sm:left-0 sm:flex">
                    0{idx + 1}
                  </span>

                  <div className="flex-1 border-b border-dc-border pb-6">
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-dc-cyan-bright" />
                      <span className="font-mono text-[11px] text-dc-text-subtle sm:hidden">
                        0{idx + 1}
                      </span>
                      <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-dc-text-muted sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
