import { Suspense, lazy, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  CheckCircle2,
  ChevronRight,
  Download,
  ExternalLink,
  Play,
  Plus,
  Star,
  X,
} from 'lucide-react'
import { GUARDIENT_HERO, GUARDIENT_OVERVIEW } from '../../data/guardientData'
import { GUARDIENT_DEMO_SCREENS } from '../../data/guardientDemoData'
import { SANCTUM_MODULES } from '../../data/sanctumData'
import { useStore } from '../../context/useStore'
import { cn } from '../../utils/cn'
import { Button, Container } from '../ui'

const GuardientPhoneCanvas = lazy(() => import('./GuardientPhoneCanvas'))

const CAMERA_PRESETS = [
  { id: 'front', label: 'Front UI' },
  { id: 'angle', label: '3/4 View' },
  { id: 'edge', label: 'Rear Profile' },
]

/**
 * Open editorial Guardient hero with breadcrumb, verified metrics, and free download actions.
 */
export function GuardientHero({ apkModalOpen, setApkModalOpen }) {
  const { navigate, addToCart, cartItems, setIsCartOpen, openDemo } = useStore()
  const prefersReducedMotion = useReducedMotion()
  const [screenIndex, setScreenIndex] = useState(0)
  const [cameraPreset, setCameraPreset] = useState('front')
  const [webglFailed, setWebglFailed] = useState(false)

  const guardientModule = SANCTUM_MODULES.find((m) => m.id === 'guardient')
  const inCart = cartItems.some((item) => item.id === 'guardient')
  const activeScreen = GUARDIENT_DEMO_SCREENS[screenIndex] || GUARDIENT_DEMO_SCREENS[0]
  const show3D = !prefersReducedMotion && !webglFailed

  useEffect(() => {
    if (!apkModalOpen) return
    const handleEsc = (e) => {
      if (e.key === 'Escape') setApkModalOpen(false)
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [apkModalOpen, setApkModalOpen])

  return (
    <section className="relative overflow-hidden border-b border-dc-border/70 py-12 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-28 h-80 bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.11),rgba(59,130,246,0.04)_55%,transparent_75%)]"
      />

      <Container className="relative">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-10 flex flex-wrap items-center gap-2 font-mono text-xs text-dc-text-subtle"
        >
          <button
            type="button"
            onClick={() => navigate('/')}
            className="cursor-pointer transition-colors hover:text-dc-cyan-bright"
          >
            Sanctum Suite
          </button>
          <ChevronRight className="h-3.5 w-3.5" />
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="cursor-pointer transition-colors hover:text-dc-cyan-bright"
          >
            Our Products
          </button>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-dc-text">Guardient</span>
        </nav>

        {/* Open 12-Column Product Hero + Interactive 3D Smartphone Hardware */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left App Summary */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <img
                src={GUARDIENT_HERO.icon}
                alt="Guardient app icon"
                className="h-24 w-24 shrink-0 rounded-2xl border border-dc-border-bright object-cover shadow-xl shadow-black/60 sm:h-28 sm:w-28"
              />

              <div className="min-w-0 flex-1">
                <p className="font-mono text-xs font-medium tracking-[0.18em] text-dc-cyan-bright uppercase">
                  Free Mobile Security · v2.0.0
                </p>

                <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[44px]">
                  {GUARDIENT_HERO.name}
                </h1>

                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <span className="font-semibold text-dc-cyan-bright">
                    {GUARDIENT_HERO.publisher}
                  </span>
                  <span className="text-dc-text-subtle">·</span>
                  <span className="text-dc-text-muted">{GUARDIENT_HERO.priceLabel}</span>
                </div>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-dc-text sm:text-lg">
                  {GUARDIENT_HERO.tagline}
                </p>
              </div>
            </div>

            {/* Verified Stats & Categories Row */}
            <div className="mt-8 grid grid-cols-3 divide-x divide-white/[0.08] border-y border-white/[0.08] py-4 text-center sm:max-w-lg sm:text-left">
              {GUARDIENT_HERO.stats.map((stat, idx) => (
                <div key={stat.label} className={idx > 0 ? 'px-3 sm:pl-5' : 'pr-3'}>
                  <p className="flex items-center justify-center gap-1 text-xl font-bold text-white sm:justify-start sm:text-2xl">
                    <span>{stat.value}</span>
                    {stat.highlight && (
                      <Star className="h-4 w-4 fill-dc-cyan-bright text-dc-cyan-bright" />
                    )}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] tracking-wider text-dc-text-subtle uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Primary Free Download Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                size="lg"
                variant="primary"
                onClick={() => setApkModalOpen(true)}
              >
                <Download className="h-4 w-4" />
                <span>Download for Android (APK)</span>
              </Button>

              <a
                href={GUARDIENT_HERO.googlePlayUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 text-sm font-medium text-white transition-colors hover:border-dc-cyan/50 hover:text-dc-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright sm:text-base"
              >
                <span>Get it on Google Play</span>
                <ExternalLink className="h-4 w-4 text-dc-cyan-bright" />
              </a>

              <Button
                size="lg"
                variant="secondary"
                onClick={() => openDemo(screenIndex)}
              >
                <Play className="h-4 w-4 fill-current text-dc-cyan-bright" />
                <span>Explore Interactive Demo</span>
              </Button>

              {guardientModule && (
                <button
                  type="button"
                  onClick={() => (inCart ? setIsCartOpen(true) : addToCart(guardientModule))}
                  className="inline-flex cursor-pointer items-center gap-1.5 px-2 py-2 text-sm font-medium text-dc-text-muted transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright"
                >
                  {inCart ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-dc-cyan-bright" />
                      <span>In Cart · View</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      <span>Add Free Plan to Cart</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Right: Interactive 3D Guardient Phone + Screen & Angle Switchers */}
          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#06090f] p-4 sm:p-5">
              {/* Camera Angle Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
                <span className="font-mono text-[10px] tracking-[0.16em] text-dc-cyan-bright uppercase">
                  INTERACTIVE 3D HARDWARE
                </span>
                <div className="flex gap-1.5">
                  {CAMERA_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setCameraPreset(preset.id)}
                      className={cn(
                        'cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[10px] transition-colors',
                        cameraPreset === preset.id
                          ? 'border-dc-cyan-bright/60 bg-dc-cyan/12 text-white'
                          : 'border-white/10 text-dc-text-muted hover:text-white',
                      )}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {show3D ? (
                <Suspense fallback={<div className="h-[340px] sm:h-[400px]" />}>
                  <GuardientPhoneCanvas
                    screenIndex={screenIndex}
                    cameraPreset={cameraPreset}
                    onFallback={() => setWebglFailed(true)}
                  />
                </Suspense>
              ) : (
                <div className="flex justify-center py-6">
                  <img
                    src={activeScreen.poster}
                    alt={activeScreen.title}
                    className="w-56 rounded-2xl border border-white/15 object-cover"
                  />
                </div>
              )}

              {/* Screen Switcher Bar (01-05) */}
              <div className="border-t border-white/[0.08] pt-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-white">
                    {activeScreen.step} · {activeScreen.title}
                  </span>
                  <span className="font-mono text-[10px] text-dc-text-subtle">
                    Drag phone to rotate
                  </span>
                </div>
                <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]">
                  {GUARDIENT_DEMO_SCREENS.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setScreenIndex(idx)}
                      className={cn(
                        'shrink-0 cursor-pointer rounded-full border px-3 py-1 font-mono text-[10px] whitespace-nowrap transition-colors',
                        idx === screenIndex
                          ? 'border-dc-cyan-bright/60 bg-dc-cyan/15 text-dc-cyan-bright'
                          : 'border-white/10 text-dc-text-muted hover:text-white',
                      )}
                    >
                      {s.step} {s.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>

      {/* APK Download Modal */}
      <AnimatePresence>
        {apkModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Download Guardient for Android"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setApkModalOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-lg rounded-2xl border border-dc-border-bright bg-dc-surface-elevated p-6 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={GUARDIENT_HERO.icon}
                    alt="Guardient"
                    className="h-12 w-12 rounded-xl border border-dc-border-bright object-cover"
                  />
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-wider text-dc-cyan-bright uppercase">
                      Android Installation Package
                    </p>
                    <h2 className="text-lg font-bold text-white">Download Guardient v2.0.0</h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setApkModalOpen(false)}
                  aria-label="Close download modal"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-dc-border bg-dc-surface text-dc-text-muted hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-dc-border py-4 text-xs">
                {GUARDIENT_OVERVIEW.appInfo.map((info) => (
                  <div key={info.label}>
                    <dt className="font-mono text-[10px] tracking-wider text-dc-text-subtle uppercase">
                      {info.label}
                    </dt>
                    <dd className="mt-1 font-medium text-white">{info.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 text-sm leading-relaxed text-dc-text-muted">
                Guardient is fully free and runs analysis directly on your device with built-in native integrity verification. Install directly from Google Play or via the official DeepCytes webstore release portal.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={GUARDIENT_HERO.googlePlayUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#04060a] transition-colors hover:bg-[#dff7fc]"
                >
                  <span>Install from Google Play</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href="https://webstore.deepcytes.io/guardient"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-dc-border-bright bg-dc-surface px-4 text-sm font-medium text-white transition-colors hover:border-dc-cyan/50"
                >
                  <span>Official Webstore</span>
                  <ExternalLink className="h-3.5 w-3.5 text-dc-cyan-bright" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
