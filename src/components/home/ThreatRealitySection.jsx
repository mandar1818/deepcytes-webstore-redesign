import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ShieldAlert } from 'lucide-react'
import { THREAT_PILLARS } from '../../data/sanctumData'
import { cn } from '../../utils/cn'
import { Card, Container, SectionHeading } from '../ui'

/**
 * Interactive 5-pillar threat reality section replacing the live site's empty scroll gap.
 */
export function ThreatRealitySection() {
  const [selectedId, setSelectedId] = useState(THREAT_PILLARS[0].id)
  const activePillar =
    THREAT_PILLARS.find((p) => p.id === selectedId) || THREAT_PILLARS[0]

  return (
    <section id="why-sanctum" className="border-b border-dc-border/70 py-20 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="THE REALITY"
            title="Most people think they're too small to be targeted."
            highlight="Until they are."
          />
          <p className="max-w-sm text-sm leading-relaxed text-dc-text-muted">
            Select a threat scenario below to inspect how everyday mobile vectors compromise privacy and how Sanctum defends against them.
          </p>
        </div>

        {/* 5 Threat Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {THREAT_PILLARS.map((pillar) => {
            const isActive = pillar.id === activePillar.id
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedId(pillar.id)}
                className={cn(
                  'group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright',
                  isActive
                    ? 'border-dc-cyan/60 bg-dc-surface-elevated shadow-[0_0_28px_-10px_rgba(6,182,212,0.45)]'
                    : 'border-dc-border bg-dc-surface hover:border-dc-border-bright',
                )}
              >
                <div className="relative h-44 w-full overflow-hidden bg-dc-bg">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className={cn(
                      'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105',
                      isActive ? 'opacity-100' : 'opacity-75 group-hover:opacity-95',
                    )}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dc-surface via-dc-surface/20 to-transparent" />
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-dc-cyan-bright uppercase">
                      {pillar.category}
                    </p>
                    <h3 className="mt-1.5 text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-dc-text-muted">
                      {pillar.subtitle}
                    </p>
                  </div>

                  <span
                    className={cn(
                      'mt-4 inline-block font-mono text-[11px] font-medium transition-colors',
                      isActive ? 'text-dc-cyan-bright' : 'text-dc-text-subtle group-hover:text-white',
                    )}
                  >
                    {isActive ? 'Active Brief' : 'Inspect Threat ->'}
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Active Threat Brief Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-6"
          >
            <Card variant="elevated" className="grid gap-6 p-6 sm:p-8 lg:grid-cols-2">
              {activePillar.slides.map((slide) => (
                <div
                  key={slide.tag}
                  className="rounded-xl border border-dc-border bg-dc-bg/60 p-5"
                >
                  <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-dc-cyan-bright uppercase">
                    {activePillar.category} // {slide.tag}
                  </span>
                  <h4 className="mt-2.5 text-lg font-semibold text-white sm:text-xl">
                    {slide.headline}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-dc-text-muted">
                    {slide.body}
                  </p>
                </div>
              ))}
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Banner Quote */}
        <div className="mt-12 flex items-center justify-center gap-3 rounded-xl border border-dc-border bg-dc-surface/60 px-6 py-4 text-center">
          <ShieldAlert className="hidden h-4 w-4 shrink-0 text-dc-cyan-bright sm:block" />
          <p className="font-mono text-xs tracking-[0.18em] text-dc-text-muted uppercase">
            Attackers don&apos;t need to hack everyone. They only need to hack you once.
          </p>
        </div>
      </Container>
    </section>
  )
}
