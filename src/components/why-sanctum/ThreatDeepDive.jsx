import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { THREAT_PILLARS } from '../../data/sanctumData'
import { cn } from '../../utils/cn'
import { Container, SectionHeading } from '../ui'

/**
 * Filterable deep-dive into the 5 verified mobile threat vectors and Sanctum responses.
 */
export function ThreatDeepDive() {
  const [selectedId, setSelectedId] = useState('all')

  const visiblePillars = useMemo(() => {
    if (selectedId === 'all') return THREAT_PILLARS
    return THREAT_PILLARS.filter((p) => p.id === selectedId)
  }, [selectedId])

  return (
    <section className="border-b border-dc-border/70 py-16 sm:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="THREAT VECTORS"
            title="Five everyday risks."
            highlight="One defense mission."
            subtitle="Inspect each verified mobile attack vector and how Sanctum Core addresses it without exposing your data."
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedId('all')}
              className={cn(
                'cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all',
                selectedId === 'all'
                  ? 'border-dc-cyan/50 bg-dc-cyan/15 text-dc-cyan-bright'
                  : 'border-dc-border bg-dc-surface text-dc-text-muted hover:text-white',
              )}
            >
              All Scenarios ({THREAT_PILLARS.length})
            </button>
            {THREAT_PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedId(pillar.id)}
                className={cn(
                  'cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all',
                  selectedId === pillar.id
                    ? 'border-dc-cyan/50 bg-dc-cyan/15 text-dc-cyan-bright'
                    : 'border-dc-border bg-dc-surface text-dc-text-muted hover:text-white',
                )}
              >
                {pillar.title.replace('.', '')}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 space-y-6">
          {visiblePillars.map((pillar) => (
            <motion.article
              key={pillar.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="grid overflow-hidden rounded-2xl border border-dc-border bg-dc-surface lg:grid-cols-12"
            >
              {/* Left Threat Visual */}
              <div className="relative flex flex-col justify-end overflow-hidden bg-dc-bg p-6 lg:col-span-4">
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dc-bg via-dc-bg/70 to-transparent" />
                <div className="relative z-10 pt-24 lg:pt-0">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-dc-cyan-bright uppercase">
                    {pillar.category}
                  </p>
                  <h3 className="mt-1.5 text-2xl font-bold text-white">{pillar.title}</h3>
                  <p className="mt-1 text-sm text-dc-text-muted">{pillar.subtitle}</p>
                </div>
              </div>

              {/* Right Slide 01 & Slide 02 Explanations */}
              <div className="grid gap-4 p-6 sm:grid-cols-2 lg:col-span-8 lg:p-7">
                {pillar.slides.map((slide, idx) => (
                  <div
                    key={slide.tag}
                    className={cn(
                      'rounded-xl border p-5',
                      idx === 1
                        ? 'border-dc-cyan/30 bg-dc-cyan/5'
                        : 'border-dc-border bg-dc-bg/60',
                    )}
                  >
                    <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-dc-cyan-bright uppercase">
                      {idx === 0 ? 'THE VECTOR // ' : 'SANCTUM RESPONSE // '}
                      {slide.tag}
                    </span>
                    <h4 className="mt-2 text-lg font-bold text-white">{slide.headline}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-dc-text-muted">
                      {slide.body}
                    </p>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  )
}
