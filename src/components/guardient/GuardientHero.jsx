import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  ChevronRight,
  Download,
  ExternalLink,
  Plus,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react'
import { GUARDIENT_HERO, GUARDIENT_OVERVIEW } from '../../data/guardientData'
import { SANCTUM_MODULES } from '../../data/sanctumData'
import { useStore } from '../../context/useStore'
import { Badge, Button, Container } from '../ui'

/**
 * Guardient hero with breadcrumb, app icon, verified metrics, and prominent free download actions.
 */
export function GuardientHero({ apkModalOpen, setApkModalOpen }) {
  const { navigate, addToCart, cartItems, setIsCartOpen } = useStore()
  const guardientModule = SANCTUM_MODULES.find((m) => m.id === 'guardient')
  const inCart = cartItems.some((item) => item.id === 'guardient')

  useEffect(() => {
    if (!apkModalOpen) return
    const handleEsc = (e) => {
      if (e.key === 'Escape') setApkModalOpen(false)
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [apkModalOpen, setApkModalOpen])

  return (
    <section className="relative overflow-hidden border-b border-dc-border/70 py-10 sm:py-14 lg:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-28 h-80 bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.14),rgba(59,130,246,0.06)_50%,transparent_75%)]"
      />

      <Container className="relative">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 font-mono text-xs text-dc-text-subtle"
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

        {/* Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-2xl border border-dc-border-bright bg-dc-surface/90 p-6 shadow-2xl shadow-black/50 sm:p-8 lg:p-10"
        >
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Left App Summary */}
            <div className="lg:col-span-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="relative shrink-0">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-dc-cyan/30 to-dc-blue/20 blur-md"
                  />
                  <img
                    src={GUARDIENT_HERO.icon}
                    alt="Guardient app icon"
                    className="relative h-24 w-24 rounded-2xl border border-dc-border-bright object-cover shadow-lg sm:h-28 sm:w-28"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge icon={ShieldCheck}>Free Mobile Security</Badge>
                    <span className="font-mono text-xs text-dc-text-subtle">
                      v2.0.0 · Android
                    </span>
                  </div>

                  <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px]">
                    {GUARDIENT_HERO.name}
                  </h1>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <span className="font-semibold text-dc-cyan-bright">
                      {GUARDIENT_HERO.publisher}
                    </span>
                    <span className="text-dc-text-subtle">·</span>
                    <span className="text-dc-text-muted">{GUARDIENT_HERO.priceLabel}</span>
                  </div>

                  <p className="mt-4 max-w-2xl border-l-2 border-dc-cyan/60 pl-4 text-base leading-relaxed text-dc-text">
                    {GUARDIENT_HERO.tagline}
                  </p>
                </div>
              </div>

              {/* Primary Free Download Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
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
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-dc-border-bright bg-dc-surface-elevated px-6 text-base font-medium text-white transition-all hover:border-dc-cyan/50 hover:text-dc-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
                >
                  <span>Get it on Google Play</span>
                  <ExternalLink className="h-4 w-4 text-dc-cyan-bright" />
                </a>

                {guardientModule && (
                  <Button
                    size="lg"
                    variant="ghost"
                    onClick={() => (inCart ? setIsCartOpen(true) : addToCart(guardientModule))}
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
                  </Button>
                )}
              </div>
            </div>

            {/* Right Metrics & Tags */}
            <div className="space-y-4 rounded-xl border border-dc-border bg-dc-bg/80 p-5 lg:col-span-4">
              <div className="grid grid-cols-3 divide-x divide-dc-border text-center">
                {GUARDIENT_HERO.stats.map((stat) => (
                  <div key={stat.label} className="px-2">
                    <p className="flex items-center justify-center gap-1 text-xl font-bold text-white sm:text-2xl">
                      <span>{stat.value}</span>
                      {stat.highlight && (
                        <Star className="h-4 w-4 fill-dc-cyan-bright text-dc-cyan-bright" />
                      )}
                    </p>
                    <p className="mt-1 font-mono text-[10px] tracking-wider text-dc-text-subtle uppercase">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-dc-border pt-4">
                <p className="mb-2.5 font-mono text-[10px] tracking-wider text-dc-text-subtle uppercase">
                  Categories & Architecture
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {GUARDIENT_HERO.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-dc-border bg-dc-surface px-2.5 py-1 font-mono text-[11px] text-dc-text-muted"
                    >
                      {tag}
                    </span>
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

              <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-dc-border bg-dc-bg/70 p-4 text-xs">
                {GUARDIENT_OVERVIEW.appInfo.map((info) => (
                  <div key={info.label}>
                    <p className="font-mono text-[10px] tracking-wider text-dc-text-subtle uppercase">
                      {info.label}
                    </p>
                    <p className="mt-0.5 font-medium text-white">{info.value}</p>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-dc-text-muted">
                Guardient is fully free and runs analysis directly on your device with built-in native integrity verification. Install directly from Google Play or via the official DeepCytes webstore release portal.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={GUARDIENT_HERO.googlePlayUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-dc-cyan to-dc-blue px-5 text-sm font-semibold text-slate-950 transition-all hover:brightness-110"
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
