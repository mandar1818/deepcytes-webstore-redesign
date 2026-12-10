import { Suspense, lazy, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Maximize2,
  Play,
  RotateCcw,
  Smartphone,
} from 'lucide-react'
import { SANCTUM_MODULES } from '../../data/sanctumData'
import { useStore } from '../../context/useStore'
import { cn } from '../../utils/cn'
import { Button, Container, SanctumMark } from '../ui'

const SanctumCoreCanvas = lazy(() => import('./SanctumCoreCanvas'))

function RadialCoreFallback({ activeIndex, onSelectIndex }) {
  const count = SANCTUM_MODULES.length
  const cx = 160
  const cy = 160
  const r = 112

  return (
    <div className="mx-auto w-full max-w-[300px]">
      <svg
        viewBox="0 0 320 320"
        className="h-auto w-full overflow-visible select-none"
        role="img"
        aria-label="Sanctum Core radial architecture linking central defense core to 8 security layers"
      >
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="rgba(148,163,184,0.18)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <circle cx={cx} cy={cy} r={54} fill="none" stroke="rgba(34,211,238,0.22)" strokeWidth="1" />
        {SANCTUM_MODULES.map((mod, idx) => {
          const angle = (idx / count) * Math.PI * 2 - Math.PI / 2
          const nx = cx + Math.cos(angle) * r
          const ny = cy + Math.sin(angle) * r
          const isActive = idx === activeIndex
          return (
            <g key={mod.id}>
              <line
                x1={cx}
                y1={cy}
                x2={nx}
                y2={ny}
                stroke={isActive ? '#22d3ee' : 'rgba(148,163,184,0.2)'}
                strokeWidth={isActive ? 2 : 1}
              />
              <g
                onClick={() => onSelectIndex(idx, true)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Select Layer ${mod.layer} ${mod.shortName || mod.name}`}
              >
                <circle
                  cx={nx}
                  cy={ny}
                  r={isActive ? 20 : 16}
                  fill={isActive ? '#0c1f2e' : '#080c14'}
                  stroke={isActive ? '#22d3ee' : 'rgba(255,255,255,0.16)'}
                  strokeWidth={isActive ? 2 : 1}
                />
                <text
                  x={nx}
                  y={ny + 4}
                  textAnchor="middle"
                  fill={isActive ? '#22d3ee' : '#94a3b8'}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                >
                  {mod.layer}
                </text>
              </g>
            </g>
          )
        })}
        <circle cx={cx} cy={cy} r={28} fill="#060b14" stroke="#22d3ee" strokeOpacity="0.65" strokeWidth="1.5" />
      </svg>
      <div className="pointer-events-none relative -mt-[170px] mb-[130px] flex justify-center">
        <SanctumMark className="h-8 w-8 text-dc-cyan-bright" />
      </div>
    </div>
  )
}

/**
 * Signature interactive 3D Sanctum Core architecture connecting 8 specialized modules on desktop and mobile.
 */
export function SanctumCoreSection() {
  const { navigate, currency, openDemo } = useStore()
  const prefersReducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isFocused, setIsFocused] = useState(false)
  const [webglFailed, setWebglFailed] = useState(false)

  const activeLayer = SANCTUM_MODULES[activeIndex] || SANCTUM_MODULES[0]
  const priceText = activeLayer.pricingPrefix
    ? `${activeLayer.pricingPrefix} ${activeLayer.formattedPrices[currency]}`
    : activeLayer.formattedPrices[currency]

  const selectLayer = (idx, focusCamera = true) => {
    setActiveIndex(idx)
    if (focusCamera) setIsFocused(true)
  }

  const prevLayer = () =>
    selectLayer(activeIndex > 0 ? activeIndex - 1 : SANCTUM_MODULES.length - 1, true)
  const nextLayer = () =>
    selectLayer(activeIndex < SANCTUM_MODULES.length - 1 ? activeIndex + 1 : 0, true)

  const show3D = !prefersReducedMotion && !webglFailed

  return (
    <section
      id="ecosystem"
      className="relative scroll-mt-16 border-t border-white/[0.08] bg-[#04060a] py-20 sm:py-24 lg:py-28"
    >
      <Container className="space-y-20">
        {/* Part 1: Sanctum Core 3D Spatial Architecture */}
        <div>
          <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.2em] text-dc-cyan-bright uppercase">
                SANCTUM CORE · 8 INTEGRATED LAYERS
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[46px] lg:leading-[1.08]">
                Reduce your digital attack{' '}
                <span className="text-dc-cyan-bright">surface.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-dc-text-muted sm:text-base">
                Eight distinct security layers interlock around the Sanctum Core reactor—covering app telemetry, AES-256 storage, private communications, physical breach sensors, BLE anti-tracking, forensics, diagnostics, and hardware locks.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
              {show3D && (
                <button
                  type="button"
                  onClick={() => setIsFocused((prev) => !prev)}
                  className={cn(
                    'inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 font-mono text-[11px] font-semibold uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright',
                    isFocused
                      ? 'border-dc-cyan-bright/50 bg-dc-cyan/12 text-dc-cyan-bright'
                      : 'border-white/12 text-dc-text-muted hover:border-white/30 hover:text-white',
                  )}
                >
                  {isFocused ? (
                    <>
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Full Architecture</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3.5 w-3.5" />
                      <span>Focus Layer {activeLayer.layer}</span>
                    </>
                  )}
                </button>
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevLayer}
                  aria-label="Previous security layer"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/12 text-dc-text-muted transition-colors hover:border-dc-cyan/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <span className="min-w-[54px] text-center font-mono text-xs text-dc-text-muted">
                  {activeLayer.layer} / 08
                </span>
                <button
                  type="button"
                  onClick={nextLayer}
                  aria-label="Next security layer"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/12 text-dc-text-muted transition-colors hover:border-dc-cyan/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Horizontal Touch Layer Selector Strip */}
          <div className="mt-6 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] lg:hidden">
            {SANCTUM_MODULES.map((mod, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={mod.id}
                  type="button"
                  aria-label={`Select Layer ${mod.layer} ${mod.shortName || mod.name}`}
                  onClick={() => selectLayer(idx, true)}
                  className={cn(
                    'flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright',
                    isActive
                      ? 'border-dc-cyan-bright/60 bg-dc-cyan/12 text-white'
                      : 'border-white/10 bg-white/[0.02] text-dc-text-muted hover:text-white',
                  )}
                >
                  <span className="font-mono text-[10px] text-dc-cyan-bright">
                    {mod.layer}
                  </span>
                  <span>{mod.shortName || mod.name}</span>
                </button>
              )
            })}
          </div>

          {/* Interactive 3D Architecture + Synchronized Dossier & Selector */}
          <div className="mt-6 grid items-center gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-12">
            <div className="relative min-w-0 lg:col-span-6">
              {show3D ? (
                <div className="relative">
                  <Suspense
                    fallback={
                      <RadialCoreFallback
                        activeIndex={activeIndex}
                        onSelectIndex={selectLayer}
                      />
                    }
                  >
                    <SanctumCoreCanvas
                      activeIndex={activeIndex}
                      isFocused={isFocused}
                      onSelectIndex={selectLayer}
                      onFallback={() => setWebglFailed(true)}
                    />
                  </Suspense>
                  <p className="mt-1 text-center font-mono text-[10px] tracking-[0.14em] text-dc-text-subtle uppercase sm:text-[11px]">
                    Drag to rotate · Tap any 3D layer structure to focus camera
                  </p>
                </div>
              ) : (
                <RadialCoreFallback
                  activeIndex={activeIndex}
                  onSelectIndex={selectLayer}
                />
              )}
            </div>

            <div className="min-w-0 space-y-8 lg:col-span-6">
              {/* Active Layer Architectural Dossier */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLayer.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="border-l-2 border-dc-cyan-bright pl-5 sm:pl-6"
                >
                  <div className="flex flex-wrap items-center gap-4">
                    <img
                      src={activeLayer.image}
                      alt={activeLayer.name}
                      className="h-12 w-12 shrink-0 rounded-xl border border-white/15 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-[0.16em] uppercase">
                        <span className="text-dc-cyan-bright">
                          LAYER {activeLayer.layer}
                        </span>
                        <span className="text-dc-text-subtle">·</span>
                        <span className="text-white">{priceText}</span>
                        <span className="text-dc-text-subtle">·</span>
                        <span className="inline-flex items-center gap-1 text-dc-text-muted">
                          <Smartphone className="h-3 w-3" />
                          {activeLayer.platforms.join(' / ')}
                        </span>
                      </div>
                      <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                        {activeLayer.name}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-dc-text-muted sm:text-base">
                    {activeLayer.description}
                  </p>

                  <p className="mt-3 font-mono text-[11px] tracking-wide text-dc-text-subtle">
                    {activeLayer.tags.join('  ·  ')}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        navigate(
                          activeLayer.id === 'guardient' ? '/guardient' : '/products',
                        )
                      }
                      className="group inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-dc-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright"
                    >
                      <span>
                        {activeLayer.id === 'guardient'
                          ? 'Inspect Guardient Specifications'
                          : 'View Module in Catalog'}
                      </span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </button>

                    {activeLayer.id === 'guardient' && (
                      <button
                        type="button"
                        onClick={() => openDemo(0)}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-dc-cyan-bright transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>Launch Guardient Tour</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Desktop 8-Layer Precision Index */}
              <div className="hidden grid-cols-2 gap-x-6 border-t border-white/[0.08] pt-6 lg:grid">
                {SANCTUM_MODULES.map((mod, idx) => {
                  const isActive = idx === activeIndex
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => selectLayer(idx, true)}
                      className={cn(
                        'flex cursor-pointer items-center justify-between border-b border-white/[0.06] py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright',
                        isActive ? 'text-white' : 'text-dc-text-muted hover:text-white',
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={cn(
                            'font-mono text-[11px] font-semibold',
                            isActive ? 'text-dc-cyan-bright' : 'text-dc-text-subtle',
                          )}
                        >
                          {mod.layer}
                        </span>
                        <span className="truncate text-sm font-medium">
                          {mod.shortName || mod.name}
                        </span>
                      </span>
                      <span
                        className={cn(
                          'h-1.5 w-1.5 shrink-0 rounded-full transition-colors',
                          isActive ? 'bg-dc-cyan-bright' : 'bg-transparent',
                        )}
                      />
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Flagship Guardient Callout Band */}
        <div className="flex flex-col justify-between gap-6 border-t border-white/[0.08] pt-10 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <img
              src="/images/products/guardient.jpg"
              alt="Guardient mobile security icon"
              className="h-14 w-14 shrink-0 rounded-2xl border border-white/15 object-cover"
            />
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-dc-cyan-bright uppercase">
                START WITH LAYER 01 · FREE ANDROID APP
              </p>
              <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">
                Guardient v2.0.0 — 4.8 ★ (12,482 reviews) · 50K+ Downloads
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Button size="md" variant="primary" onClick={() => navigate('/guardient')}>
              <span>Explore Guardient</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <a
              href="https://play.google.com/store/apps/details?id=com.deepcytes.guardient&hl=en_IN"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-medium text-white transition-colors hover:border-dc-cyan/50 hover:text-dc-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
            >
              <span>Google Play</span>
              <ExternalLink className="h-3.5 w-3.5 text-dc-cyan-bright" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
