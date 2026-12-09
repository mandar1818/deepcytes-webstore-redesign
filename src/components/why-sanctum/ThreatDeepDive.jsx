import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { THREAT_PILLARS } from '../../data/sanctumData'
import { cn } from '../../utils/cn'
import { Container, SectionHeading } from '../ui'

/**
 * Alternating editorial split rows inspecting the 5 verified mobile threat vectors without nested boxes.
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
        <div className="flex flex-col justify-between gap-6 border-b border-dc-border pb-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="THREAT VECTORS"
            title="Five everyday risks."
            highlight="One defense mission."
            subtitle="Inspect each verified mobile attack vector and how Sanctum Core addresses it without exposing your data."
          />

          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => setSelectedId('all')}
              className={cn(
                'cursor-pointer pb-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright',
                selectedId === 'all'
                  ? 'border-b-2 border-dc-cyan-bright text-white'
                  : 'text-dc-text-muted hover:text-white',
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
                  'cursor-pointer pb-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright',
                  selectedId === pillar.id
                    ? 'border-b-2 border-dc-cyan-bright text-white'
                    : 'text-dc-text-muted hover:text-white',
                )}
              >
                {pillar.title.replace('.', '')}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-dc-border">
          {visiblePillars.map((pillar, index) => {
            const reverse = index % 2 === 1
            return (
              <motion.article
                key={pillar.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="grid items-center gap-8 py-12 lg:grid-cols-12 lg:gap-12"
              >
                {/* Borderless Threat Artwork */}
                <div
                  className={cn(
                    'group relative overflow-hidden rounded-lg bg-[#04060a] lg:col-span-5',
                    reverse && 'lg:order-2',
                  )}
                >
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="h-64 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-72"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04060a] via-[#04060a]/30 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#04060a]/45 via-transparent to-[#04060a]/45" />
                  <div className="absolute right-5 bottom-5 left-5">
                    <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-dc-cyan-bright uppercase">
                      {pillar.category}
                    </p>
                    <h3 className="mt-1 text-2xl font-bold text-white">{pillar.title}</h3>
                    <p className="mt-0.5 text-sm text-dc-text-muted">{pillar.subtitle}</p>
                  </div>
                </div>

                {/* Editorial Vector & Response Columns */}
                <div
                  className={cn(
                    'grid gap-8 sm:grid-cols-2 lg:col-span-7',
                    reverse && 'lg:order-1',
                  )}
                >
                  {pillar.slides.map((slide, idx) => (
                    <div
                      key={slide.tag}
                      className={cn(
                        'border-l-2 pl-5',
                        idx === 1 ? 'border-dc-cyan/60' : 'border-dc-border-bright',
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
            )
          })}
        </div>
      </Container>
    </section>
  )
}
