import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Lock,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react'
import { GUARDIENT_HERO } from '../../data/guardientData'
import { GUARDIENT_DEMO_SCREENS } from '../../data/guardientDemoData'
import { useStore } from '../../context/useStore'
import { cn } from '../../utils/cn'
import { Button } from '../ui'

/**
 * Interactive Click-to-Explore Guardient smartphone demonstration modal.
 * Supports screen navigation, touch swipes, keyboard controls, and switching between interactive UI & official posters.
 */
export function GuardientDemoModal() {
  const { isDemoOpen, closeDemo, demoStep, setDemoStep, navigate } = useStore()
  const [viewMode, setViewMode] = useState('interactive')
  const [selectedRiskIndex, setSelectedRiskIndex] = useState(0)
  const touchStartX = useRef(null)

  const total = GUARDIENT_DEMO_SCREENS.length
  const currentScreen = GUARDIENT_DEMO_SCREENS[demoStep] || GUARDIENT_DEMO_SCREENS[0]

  useEffect(() => {
    if (!isDemoOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKey = (e) => {
      if (e.key === 'Escape') closeDemo()
      if (e.key === 'ArrowRight') setDemoStep((prev) => (prev + 1) % total)
      if (e.key === 'ArrowLeft') setDemoStep((prev) => (prev - 1 + total) % total)
    }
    document.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', handleKey)
    }
  }, [isDemoOpen, closeDemo, setDemoStep, total])

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const diff = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(diff) > 45) {
      if (diff < 0) {
        setDemoStep((prev) => (prev + 1) % total)
      } else {
        setDemoStep((prev) => (prev - 1 + total) % total)
      }
    }
    touchStartX.current = null
  }

  return (
    <AnimatePresence>
      {isDemoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Guardient Interactive Product Demo"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDemo}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="relative z-10 flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-dc-border-bright bg-[#070b11] shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dc-border px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <img
                  src="/images/products/guardient.jpg"
                  alt="Guardient"
                  className="h-9 w-9 rounded-xl border border-dc-border-bright object-cover"
                />
                <div>
                  <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-dc-cyan-bright uppercase">
                    Interactive Product Demo · Screen {demoStep + 1} of {total}
                  </p>
                  <h2 className="text-base font-bold text-white sm:text-lg">
                    Guardient v2.0.0 Walkthrough
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                {/* Mode Toggle: Interactive App UI vs Official Screens */}
                <div className="hidden rounded-lg border border-dc-border bg-dc-bg p-0.5 sm:flex">
                  <button
                    type="button"
                    onClick={() => setViewMode('interactive')}
                    className={cn(
                      'cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                      viewMode === 'interactive'
                        ? 'bg-dc-cyan/15 text-dc-cyan-bright'
                        : 'text-dc-text-muted hover:text-white',
                    )}
                  >
                    Interactive UI
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('poster')}
                    className={cn(
                      'cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                      viewMode === 'poster'
                        ? 'bg-dc-cyan/15 text-dc-cyan-bright'
                        : 'text-dc-text-muted hover:text-white',
                    )}
                  >
                    Official Preview
                  </button>
                </div>

                <button
                  type="button"
                  onClick={closeDemo}
                  aria-label="Close interactive demo"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-dc-border-bright bg-dc-surface text-dc-text-muted transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Main Content */}
            <div className="grid flex-1 items-center gap-8 overflow-y-auto p-5 sm:p-8 lg:grid-cols-12">
              {/* Left: Smartphone Frame */}
              <div
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="flex flex-col items-center justify-center lg:col-span-6"
              >
                <div className="w-full max-w-[300px] rounded-[36px] border border-white/15 bg-gradient-to-b from-[#161e2b] to-[#06090f] p-2.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)]">
                  <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#070b12]">
                    {/* Status Bar */}
                    <div className="flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[10px] text-dc-text-muted">
                      <span>11:01</span>
                      <span className="h-2 w-2 rounded-full bg-black ring-1 ring-white/10" />
                      <span className="font-mono text-[9px] text-dc-cyan-bright">LOCAL</span>
                    </div>

                    {/* Screen Viewport */}
                    <div className="min-h-[395px] px-3.5 pb-2">
                      <AnimatePresence mode="wait">
                        {viewMode === 'poster' ? (
                          <motion.div
                            key={`poster-${currentScreen.id}`}
                            initial={{ opacity: 0, x: 16 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -16 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden rounded-2xl border border-white/10"
                          >
                            <img
                              src={currentScreen.poster}
                              alt={currentScreen.title}
                              className="aspect-[9/15] w-full object-cover"
                            />
                          </motion.div>
                        ) : (
                          <motion.div
                            key={`ui-${currentScreen.id}`}
                            initial={{ opacity: 0, x: 16 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -16 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-3 py-2"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[10px] tracking-wider text-dc-cyan-bright uppercase">
                                {currentScreen.title}
                              </span>
                              <span className="text-[10px] text-dc-text-subtle">
                                {currentScreen.step} / 05
                              </span>
                            </div>

                            {currentScreen.id === 'risk-overview' && (
                              <div className="space-y-3">
                                <div className="rounded-2xl border border-white/[0.07] bg-[#0d1421] p-4 text-center">
                                  <p className="font-mono text-[10px] text-dc-text-subtle uppercase">
                                    Device Posture
                                  </p>
                                  <p className="mt-1 text-3xl font-bold text-white">22 Apps</p>
                                  <p className="mt-0.5 text-[11px] text-dc-text-muted">
                                    Analyzed on-device
                                  </p>
                                </div>
                                <div className="grid grid-cols-3 gap-2">
                                  {currentScreen.metrics.map((m) => (
                                    <div
                                      key={m.label}
                                      className="rounded-xl border border-white/[0.06] bg-[#0b111c] p-2.5 text-center"
                                    >
                                      <p className="text-lg font-bold text-white">{m.value}</p>
                                      <p className="text-[10px] text-dc-text-muted">{m.label}</p>
                                    </div>
                                  ))}
                                </div>
                                <div className="rounded-xl border border-dc-cyan/25 bg-dc-cyan/5 p-3 text-[11px] text-dc-text">
                                  No cloud scanning · 0 bytes uploaded
                                </div>
                              </div>
                            )}

                            {currentScreen.id === 'app-details' && (
                              <div className="space-y-2.5">
                                <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#0d1421] p-3">
                                  <div>
                                    <p className="text-xs font-bold text-white">
                                      {currentScreen.sampleApp}
                                    </p>
                                    <p className="font-mono text-[9px] text-dc-text-subtle">
                                      {currentScreen.samplePackage}
                                    </p>
                                  </div>
                                  <span className="rounded-lg border border-amber-400/35 bg-amber-400/10 px-2 py-1 font-mono text-xs font-bold text-amber-300">
                                    {currentScreen.sampleScore}/100
                                  </span>
                                </div>
                                <p className="font-mono text-[9px] tracking-wider text-dc-text-subtle uppercase">
                                  Tap a factor to inspect
                                </p>
                                {currentScreen.riskFactors.map((factor, idx) => (
                                  <button
                                    key={factor.title}
                                    type="button"
                                    onClick={() => setSelectedRiskIndex(idx)}
                                    className={cn(
                                      'w-full cursor-pointer rounded-xl border p-2.5 text-left transition-colors',
                                      selectedRiskIndex === idx
                                        ? 'border-dc-cyan/45 bg-dc-cyan/10'
                                        : 'border-white/[0.06] bg-[#0b111c]',
                                    )}
                                  >
                                    <p className="text-[11px] font-semibold text-white">
                                      {factor.title}
                                    </p>
                                    <p className="mt-0.5 text-[10px] text-dc-text-muted">
                                      {factor.detail}
                                    </p>
                                  </button>
                                ))}
                              </div>
                            )}

                            {currentScreen.id === 'permission-list' && (
                              <div className="space-y-2">
                                {currentScreen.categories.map((cat) => (
                                  <div
                                    key={cat.name}
                                    className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#0b111c] p-3"
                                  >
                                    <div>
                                      <p className="text-xs font-semibold text-white">{cat.name}</p>
                                      <p className="text-[10px] text-dc-text-muted">{cat.detail}</p>
                                    </div>
                                    <span className="font-mono text-[9px] text-dc-cyan-bright">
                                      {cat.risk}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}

                            {currentScreen.id === 'app-activity' && (
                              <div className="space-y-2.5">
                                <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#0d1421] p-3.5">
                                  <div>
                                    <p className="font-mono text-[9px] text-dc-text-subtle uppercase">
                                      Active Today
                                    </p>
                                    <p className="text-xl font-bold text-white">
                                      {currentScreen.activeTime}
                                    </p>
                                  </div>
                                  <div className="text-right">
                                    <p className="font-mono text-[9px] text-dc-text-subtle uppercase">
                                      Storage
                                    </p>
                                    <p className="text-sm font-semibold text-dc-cyan-bright">
                                      {currentScreen.storageTotal}
                                    </p>
                                  </div>
                                </div>
                                {currentScreen.apps.map((app) => (
                                  <div
                                    key={app.name}
                                    className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-[#0b111c] px-3 py-2.5"
                                  >
                                    <div>
                                      <p className="text-xs font-semibold text-white">{app.name}</p>
                                      <p className="font-mono text-[9px] text-dc-text-subtle">
                                        {app.size}
                                      </p>
                                    </div>
                                    <span className="font-mono text-[10px] text-dc-cyan-bright">
                                      {app.duration}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}

                            {currentScreen.id === 'permissions-audit' && (
                              <div className="space-y-2.5">
                                <div className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#0d1421] px-3.5 py-2.5">
                                  <span className="text-xs text-dc-text-muted">Package Size</span>
                                  <span className="font-mono text-xs font-bold text-white">
                                    {currentScreen.packageSize}
                                  </span>
                                </div>
                                <div className="rounded-xl border border-white/[0.06] bg-[#0b111c] p-3">
                                  <p className="mb-2 font-mono text-[9px] tracking-wider text-dc-text-subtle uppercase">
                                    Permissions Given
                                  </p>
                                  <ul className="space-y-1.5 text-[11px] text-rose-300">
                                    {currentScreen.permissions.map((perm) => (
                                      <li key={perm} className="flex items-center gap-2">
                                        <span className="h-1 w-1 rounded-full bg-rose-400" />
                                        <span>{perm}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* In-Phone Bottom Tab Bar */}
                    <div className="grid grid-cols-3 border-t border-white/[0.07] bg-[#090e17] py-2 text-[9px]">
                      <button
                        type="button"
                        onClick={() => setDemoStep(0)}
                        className={cn(
                          'flex cursor-pointer flex-col items-center gap-0.5 py-1',
                          demoStep <= 1 ? 'text-dc-cyan-bright' : 'text-dc-text-subtle',
                        )}
                      >
                        <Layers className="h-3.5 w-3.5" />
                        <span>Dashboard</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDemoStep(2)}
                        className={cn(
                          'flex cursor-pointer flex-col items-center gap-0.5 py-1',
                          demoStep === 2 || demoStep === 4
                            ? 'text-dc-cyan-bright'
                            : 'text-dc-text-subtle',
                        )}
                      >
                        <Lock className="h-3.5 w-3.5" />
                        <span>Permissions</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDemoStep(3)}
                        className={cn(
                          'flex cursor-pointer flex-col items-center gap-0.5 py-1',
                          demoStep === 3 ? 'text-dc-cyan-bright' : 'text-dc-text-subtle',
                        )}
                      >
                        <Activity className="h-3.5 w-3.5" />
                        <span>Activity</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Prev / Next Phone Controls */}
                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setDemoStep((demoStep - 1 + total) % total)}
                    aria-label="Previous demo screen"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-dc-border-bright bg-dc-surface text-white transition-colors hover:border-dc-cyan/60"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-mono text-xs text-dc-text-muted">
                    Swipe or click arrows · {demoStep + 1}/{total}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDemoStep((demoStep + 1) % total)}
                    aria-label="Next demo screen"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-dc-border-bright bg-dc-surface text-white transition-colors hover:border-dc-cyan/60"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Right: Screen Selector & Context */}
              <div className="space-y-6 lg:col-span-6">
                <div>
                  <p className="font-mono text-xs font-medium tracking-[0.18em] text-dc-cyan-bright uppercase">
                    {currentScreen.step} // {currentScreen.title}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                    {currentScreen.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-dc-text-muted sm:text-base">
                    {currentScreen.summary}
                  </p>
                </div>

                {/* Screen Navigation List */}
                <div className="divide-y divide-dc-border border-y border-dc-border">
                  {GUARDIENT_DEMO_SCREENS.map((screen, idx) => {
                    const active = idx === demoStep
                    return (
                      <button
                        key={screen.id}
                        type="button"
                        onClick={() => setDemoStep(idx)}
                        className={cn(
                          'flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright',
                          active ? 'text-white' : 'text-dc-text-muted hover:text-white',
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              'font-mono text-xs',
                              active ? 'text-dc-cyan-bright' : 'text-dc-text-subtle',
                            )}
                          >
                            {screen.step}
                          </span>
                          <span className="text-sm font-semibold">{screen.title}</span>
                        </div>
                        <span className="font-mono text-[11px] text-dc-text-subtle">
                          {active ? 'Viewing' : 'Select'}
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* Mobile View Mode Toggle */}
                <div className="flex gap-2 sm:hidden">
                  <button
                    type="button"
                    onClick={() => setViewMode('interactive')}
                    className={cn(
                      'flex-1 cursor-pointer rounded-lg border py-2 text-xs font-medium',
                      viewMode === 'interactive'
                        ? 'border-dc-cyan/50 bg-dc-cyan/15 text-dc-cyan-bright'
                        : 'border-dc-border text-dc-text-muted',
                    )}
                  >
                    Interactive UI
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('poster')}
                    className={cn(
                      'flex-1 cursor-pointer rounded-lg border py-2 text-xs font-medium',
                      viewMode === 'poster'
                        ? 'border-dc-cyan/50 bg-dc-cyan/15 text-dc-cyan-bright'
                        : 'border-dc-border text-dc-text-muted',
                    )}
                  >
                    Official Preview
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => {
                      closeDemo()
                      navigate('/guardient')
                    }}
                  >
                    <Smartphone className="h-4 w-4" />
                    <span>Open Guardient Page</span>
                  </Button>
                  <a
                    href={GUARDIENT_HERO.googlePlayUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-dc-border-bright bg-dc-surface px-4 text-sm font-medium text-white transition-colors hover:border-dc-cyan/50 hover:text-dc-cyan-bright"
                  >
                    <span>Google Play</span>
                    <ExternalLink className="h-3.5 w-3.5 text-dc-cyan-bright" />
                  </a>
                </div>

                <p className="flex items-center gap-2 text-xs text-dc-text-subtle">
                  <ShieldCheck className="h-3.5 w-3.5 text-dc-cyan-bright" />
                  <span>
                    Frontend walkthrough using verified Guardient v2.0.0 screens. Live scanning runs locally on Android.
                  </span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
