import { Suspense, lazy, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Play, ShieldAlert, ShieldCheck } from 'lucide-react'
import { THREAT_PILLARS } from '../../data/sanctumData'
import { useStore } from '../../context/useStore'
import { cn } from '../../utils/cn'
import { Container } from '../ui'

const ThreatSceneCanvas = lazy(() => import('./ThreatSceneCanvas'))

/**
 * Interactive 3D Threat Reality section: live Exposed-vs-Protected 3D threat simulation paired with verified scenario storytelling.
 */
export function ThreatRealitySection() {
  const { navigate, openDemo } = useStore()
  const prefersReducedMotion = useReducedMotion()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [isProtected, setIsProtected] = useState(true)
  const [webglFailed, setWebglFailed] = useState(false)

  const activePillar = THREAT_PILLARS[selectedIndex] || THREAT_PILLARS[0]
  const show3D = !prefersReducedMotion && !webglFailed

  const goPrev = () =>
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : THREAT_PILLARS.length - 1))
  const goNext = () =>
    setSelectedIndex((prev) => (prev < THREAT_PILLARS.length - 1 ? prev + 1 : 0))

  return (
    <section
      id="why-sanctum"
      className="border-t border-white/[0.08] bg-[#06090f] py-20 sm:py-24 lg:py-28"
    >
      <Container>
        {/* Editorial Opening */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-dc-cyan-bright uppercase">
              THE REALITY
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[46px] lg:leading-[1.08]">
              Most people think they&apos;re too small to be targeted.{' '}
              <span className="text-dc-cyan-bright">Until they are.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigate('/why-sanctum')}
            className="group inline-flex shrink-0 cursor-pointer items-center gap-2 self-start text-sm font-semibold text-white transition-colors hover:text-dc-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright lg:self-end"
          >
            <span>Read Why Sanctum</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Mobile-First Touch Horizontal Step Rail / Desktop Segmented Rail */}
        <div className="mt-10 border-b border-white/[0.08]">
          <div className="flex gap-6 overflow-x-auto pb-0 [scrollbar-width:none] sm:grid sm:grid-cols-5 sm:gap-2">
            {THREAT_PILLARS.map((pillar, idx) => {
              const isActive = idx === selectedIndex
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={cn(
                    'relative flex shrink-0 cursor-pointer flex-col items-start gap-1 pb-4 pt-2 text-left whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright sm:whitespace-normal',
                    isActive ? 'text-white' : 'text-dc-text-muted hover:text-white',
                  )}
                >
                  <span
                    className={cn(
                      'font-mono text-[11px] font-semibold',
                      isActive ? 'text-dc-cyan-bright' : 'text-dc-text-subtle',
                    )}
                  >
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-semibold sm:text-base">{pillar.title}</span>

                  {isActive && (
                    <motion.span
                      layoutId="threat-rail-bar"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-dc-cyan-bright"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Spatial 3D Threat Simulation Stage + Editorial Scenario Brief */}
        <div className="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Left: 3D Threat Field + Backdrop Plate & Exposed/Protected Toggle */}
          <div className="min-w-0 lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#04060a]">
              {/* Atmospheric scenario artwork backdrop */}
              <img
                src={activePillar.image}
                alt={activePillar.title}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04060a] via-[#04060a]/65 to-[#04060a]/45" />

              {/* Top Mode Toggle */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3 sm:px-5">
                <span className="font-mono text-[10px] tracking-[0.16em] text-dc-cyan-bright uppercase">
                  {activePillar.category} · 0{selectedIndex + 1}/0{THREAT_PILLARS.length}
                </span>

                <div
                  role="group"
                  aria-label="Simulation protection state"
                  className="inline-flex rounded-full border border-white/12 bg-black/50 p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setIsProtected(false)}
                    className={cn(
                      'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase transition-colors',
                      !isProtected
                        ? 'bg-rose-500/20 text-rose-300'
                        : 'text-dc-text-muted hover:text-white',
                    )}
                  >
                    <ShieldAlert className="h-3 w-3" />
                    <span>Exposed</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsProtected(true)}
                    className={cn(
                      'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase transition-colors',
                      isProtected
                        ? 'bg-dc-cyan/20 text-dc-cyan-bright'
                        : 'text-dc-text-muted hover:text-white',
                    )}
                  >
                    <ShieldCheck className="h-3 w-3" />
                    <span>Sanctum Protected</span>
                  </button>
                </div>
              </div>

              {/* 3D Canvas / Graceful Image Fallback */}
              <div className="relative z-10">
                {show3D ? (
                  <Suspense
                    fallback={
                      <img
                        src={activePillar.image}
                        alt={activePillar.title}
                        className="h-[280px] w-full object-cover sm:h-[340px]"
                      />
                    }
                  >
                    <ThreatSceneCanvas
                      scenarioId={activePillar.id}
                      isProtected={isProtected}
                      onFallback={() => setWebglFailed(true)}
                    />
                  </Suspense>
                ) : (
                  <img
                    src={activePillar.image}
                    alt={activePillar.title}
                    className="h-[280px] w-full object-cover sm:h-[340px]"
                  />
                )}
              </div>

              {/* Bottom Caption */}
              <div className="relative z-10 flex items-center justify-between gap-4 border-t border-white/[0.08] px-4 py-3 text-xs sm:px-5">
                <p className="font-semibold text-white">{activePillar.slides[0].headline}</p>
                <span className="hidden font-mono text-[10px] text-dc-text-subtle sm:inline">
                  Drag to orbit 3D vector field
                </span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Scenario Brief */}
          <div className="min-w-0 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="flex flex-col justify-between gap-6"
              >
                <div>
                  <h3 className="text-2xl font-bold text-white sm:text-3xl">
                    {activePillar.slides[0].headline}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-dc-text-subtle">
                    {activePillar.title} {activePillar.subtitle}
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="border-l-2 border-dc-cyan-bright/60 pl-4 sm:pl-5">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-dc-text-subtle uppercase">
                      THE VECTOR // SLIDE 01
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-dc-text-muted sm:text-base">
                      {activePillar.slides[0].body}
                    </p>
                  </div>

                  <div className="border-l-2 border-white/15 pl-4 sm:pl-5">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-dc-cyan-bright uppercase">
                      {activePillar.slides[1].headline} // SLIDE 02
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-dc-text sm:text-base">
                      {activePillar.slides[1].body}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                  <button
                    type="button"
                    onClick={() => openDemo(2)}
                    className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-dc-cyan-bright transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>See Guardient Countermeasure</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous threat vector"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/12 text-dc-text-muted transition-colors hover:border-dc-cyan/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next threat vector"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/12 text-dc-text-muted transition-colors hover:border-dc-cyan/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  )
}
