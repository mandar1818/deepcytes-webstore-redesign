import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Play, RotateCcw } from 'lucide-react'
import { HERO_CONTENT } from '../../data/sanctumData'
import { useStore } from '../../context/useStore'
import { cn } from '../../utils/cn'

const HeroMonolithCanvas = lazy(() => import('./HeroMonolithCanvas'))

function StaticMonolithFallback({ onOpenDemo }) {
  return (
    <button
      type="button"
      onClick={onOpenDemo}
      aria-label="Open interactive Guardient walkthrough"
      className="group relative mx-auto block w-[240px] cursor-pointer rounded-[32px] border border-white/15 bg-gradient-to-b from-[#151c28] to-[#080c12] p-2.5 text-left shadow-[0_28px_60px_-15px_rgba(0,0,0,0.9)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright sm:w-[270px]"
    >
      <div className="relative overflow-hidden rounded-[24px] border border-white/[0.09] bg-[#060910] p-4">
        <div className="flex items-center justify-between text-[10px] text-dc-text-muted">
          <span>11:01</span>
          <span className="h-2 w-2 rounded-full bg-black ring-1 ring-white/15" />
          <span className="font-mono text-[9px] font-semibold text-dc-cyan-bright">
            ON-DEVICE
          </span>
        </div>

        <div className="mt-4">
          <p className="text-base font-bold text-white">Guardient</p>
          <p className="font-mono text-[9px] tracking-[0.14em] text-dc-text-subtle uppercase">
            {HERO_CONTENT.deviceLabel}
          </p>
        </div>

        <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#0b111c] p-3.5">
          <p className="font-mono text-[9px] tracking-[0.14em] text-dc-text-subtle uppercase">
            RISK OVERVIEW
          </p>
          <div className="mt-3 flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-white">22</p>
              <p className="font-mono text-[9px] text-dc-text-subtle uppercase">APPS</p>
            </div>
            <div className="space-y-1 text-right font-mono text-[10px]">
              <p className="text-emerald-400">Safe · 18</p>
              <p className="text-amber-300">Moderate · 3</p>
              <p className="text-rose-400">Risky · 1</p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3">
          <span className="font-mono text-[10px] tracking-[0.14em] text-dc-cyan-bright uppercase">
            TAP TO EXPLORE
          </span>
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#04060a]">
            <Play className="h-3 w-3 fill-current" />
          </span>
        </div>
      </div>
    </button>
  )
}

/**
 * Interactive 3D Hero stage preserving Sanctum Suite's 6 orbiting threat vectors on desktop and mobile.
 */
export function HeroMonolith3D({ scrollProgressRef }) {
  const { openDemo, navigate } = useStore()
  const prefersReducedMotion = useReducedMotion()
  const [webglFailed, setWebglFailed] = useState(false)
  const [activeVectorIndex, setActiveVectorIndex] = useState(0)
  const [isThreatFocused, setIsThreatFocused] = useState(false)
  const labelRefs = useRef([])

  const vectors = HERO_CONTENT.vectors
  const activeVector = vectors[activeVectorIndex] || vectors[0]
  const show3D = !prefersReducedMotion && !webglFailed

  const handleSelectVector = useCallback((idx, focus = true) => {
    setActiveVectorIndex(idx)
    setIsThreatFocused(Boolean(focus))
  }, [])

  const handleToggleDesktopVector = useCallback(
    (idx) => {
      if (idx === activeVectorIndex && isThreatFocused) {
        setIsThreatFocused(false)
      } else {
        setActiveVectorIndex(idx)
        setIsThreatFocused(true)
      }
    },
    [activeVectorIndex, isThreatFocused],
  )

  const handleResetCamera = useCallback(() => {
    setIsThreatFocused(false)
  }, [])

  const handleVectorKeyDown = useCallback(
    (e, idx) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault()
        handleSelectVector((idx + 1) % vectors.length, isThreatFocused)
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault()
        handleSelectVector((idx - 1 + vectors.length) % vectors.length, isThreatFocused)
      } else if (e.key === 'Home') {
        e.preventDefault()
        handleSelectVector(0, isThreatFocused)
      } else if (e.key === 'End') {
        e.preventDefault()
        handleSelectVector(vectors.length - 1, isThreatFocused)
      }
    },
    [handleSelectVector, isThreatFocused, vectors.length],
  )

  useEffect(() => {
    if (!isThreatFocused) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsThreatFocused(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isThreatFocused])

  return (
    <div className="relative flex w-full min-w-0 flex-col items-center">
      {/* Main 3D Command Stage */}
      <div className="relative flex w-full min-w-0 items-center justify-center">
        {show3D ? (
          <Suspense fallback={<StaticMonolithFallback onOpenDemo={() => openDemo(0)} />}>
            <HeroMonolithCanvas
              activeVectorIndex={activeVectorIndex}
              isThreatFocused={isThreatFocused}
              scrollProgressRef={scrollProgressRef}
              labelRefs={labelRefs}
              onSelectVector={handleSelectVector}
              onOpenDemo={() => openDemo(0)}
              onFallback={() => setWebglFailed(true)}
            />
          </Suspense>
        ) : (
          <StaticMonolithFallback onOpenDemo={() => openDemo(0)} />
        )}

        {/* Top Stage HUD: Honest simulation indicator & camera focus reset */}
        {show3D && (
          <div className="pointer-events-none absolute inset-x-0 top-1 z-20 flex items-center justify-between px-1 sm:px-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.16em] text-dc-text-subtle uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-dc-cyan-bright/80" />
              <span>SIMULATED THREAT RADAR</span>
            </span>

            {isThreatFocused && (
              <button
                type="button"
                onClick={handleResetCamera}
                className="pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-dc-cyan-bright/45 bg-[#060c14]/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-white uppercase backdrop-blur-md transition-colors hover:border-dc-cyan-bright hover:text-dc-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
              >
                <RotateCcw className="h-3 w-3 text-dc-cyan-bright" />
                <span>Full 3D Scene</span>
              </button>
            )}
          </div>
        )}

        {/* 3D-Projected Spatial Threat HUD Labels (Desktop & Tablet when 3D active) */}
        {show3D && (
          <div className="pointer-events-none absolute inset-0 z-10 hidden overflow-hidden md:block">
            {vectors.map((vec, idx) => {
              const isActive = idx === activeVectorIndex
              return (
                <button
                  key={vec.id}
                  ref={(el) => {
                    labelRefs.current[idx] = el
                  }}
                  type="button"
                  aria-pressed={isActive && isThreatFocused}
                  onClick={() => handleToggleDesktopVector(idx)}
                  onMouseEnter={() => {
                    if (!isThreatFocused) setActiveVectorIndex(idx)
                  }}
                  onKeyDown={(e) => handleVectorKeyDown(e, idx)}
                  style={{ left: 0, top: 0 }}
                  className={cn(
                    'pointer-events-auto absolute flex cursor-pointer items-center gap-1.5 rounded-sm border-l-2 px-2.5 py-1 font-mono text-[10px] tracking-[0.13em] whitespace-nowrap uppercase backdrop-blur-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright',
                    isActive
                      ? 'border-dc-cyan-bright bg-[#081320]/92 text-white shadow-[0_8px_24px_-8px_rgba(34,211,238,0.45)] ring-1 ring-dc-cyan-bright/40'
                      : 'border-white/25 bg-[#05080e]/78 text-dc-text-muted ring-1 ring-white/10 hover:border-dc-cyan-bright/60 hover:text-white',
                  )}
                >
                  <span
                    className={cn(
                      'text-[9px] font-semibold',
                      isActive ? 'text-dc-cyan-bright' : 'text-dc-text-subtle',
                    )}
                  >
                    0{idx + 1}
                  </span>
                  <span>{vec.label}</span>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Touch & Keyboard Threat Selector Strip (Mobile always; Desktop when 3D disabled/reduced motion) */}
      <div
        role="group"
        aria-label="Inspect simulated threat vectors"
        className={cn(
          'mt-2 flex w-full max-w-md gap-2 overflow-x-auto pb-1 [scrollbar-width:none]',
          show3D ? 'md:hidden' : 'flex-wrap justify-center',
        )}
      >
        {vectors.map((vec, idx) => {
          const isActive = idx === activeVectorIndex
          return (
            <button
              key={vec.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleSelectVector(idx, show3D)}
              onKeyDown={(e) => handleVectorKeyDown(e, idx)}
              className={cn(
                'inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[10px] tracking-[0.11em] whitespace-nowrap uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright',
                isActive
                  ? 'border-dc-cyan-bright/70 bg-dc-cyan/12 text-white'
                  : 'border-white/12 bg-white/[0.02] text-dc-text-muted hover:text-white',
              )}
            >
              <span className={cn('text-[9px]', isActive ? 'text-dc-cyan-bright' : 'text-dc-text-subtle')}>
                0{idx + 1}
              </span>
              <span>{vec.label}</span>
            </button>
          )
        })}
      </div>

      {/* Concise Active Threat Telemetry Bar + Interactive Walkthrough / Reset Controls */}
      <div className="mt-3 w-full max-w-md border-t border-white/[0.08] pt-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeVector.id}-${isThreatFocused ? 'focused' : 'orbit'}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <p className="font-mono text-[10px] tracking-[0.15em] text-dc-cyan-bright uppercase">
                0{activeVectorIndex + 1} · {activeVector.label} · LAYER: {activeVector.linkedModule}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-dc-text-muted">
                {activeVector.summary}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              {show3D && isThreatFocused && (
                <button
                  type="button"
                  onClick={handleResetCamera}
                  className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] tracking-[0.12em] text-dc-text-muted uppercase transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright md:hidden"
                >
                  <RotateCcw className="h-3 w-3 text-dc-cyan-bright" />
                  <span>Full View</span>
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  navigate(
                    activeVector.linkedModule === 'Guardient' ? '/guardient' : '/products',
                  )
                }
                className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-semibold text-white transition-colors hover:text-dc-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
              >
                <span>{activeVector.linkedModule}</span>
                <ArrowRight className="h-3 w-3 text-dc-cyan-bright" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {show3D && (
          <p className="mt-2 font-mono text-[9px] tracking-[0.14em] text-dc-text-subtle uppercase">
            Drag to orbit · Select satellite to focus · Tap phone for demo
          </p>
        )}
      </div>
    </div>
  )
}
