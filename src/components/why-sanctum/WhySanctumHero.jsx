import { Suspense, lazy, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronRight, ShieldAlert, ShieldCheck } from 'lucide-react'
import { WHY_SANCTUM_HERO } from '../../data/whySanctumData'
import { useStore } from '../../context/useStore'
import { cn } from '../../utils/cn'
import { Button, Container } from '../ui'

const SpatialPrivacyCanvas = lazy(() => import('./SpatialPrivacyCanvas'))

/**
 * Editorial Why Sanctum hero pairing mobile threat philosophy with a 3D Spatial Containment visualization.
 */
export function WhySanctumHero() {
  const { navigate } = useStore()
  const prefersReducedMotion = useReducedMotion()
  const [containmentActive, setContainmentActive] = useState(true)
  const [webglFailed, setWebglFailed] = useState(false)

  const show3D = !prefersReducedMotion && !webglFailed

  return (
    <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#04060a] py-12 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-28 h-80 bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.11),rgba(59,130,246,0.04)_50%,transparent_75%)]"
      />

      <Container className="relative">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 font-mono text-xs text-dc-text-subtle"
        >
          <button
            type="button"
            onClick={() => navigate('/')}
            className="cursor-pointer transition-colors hover:text-dc-cyan-bright"
          >
            Sanctum Suite
          </button>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-dc-text">Why Sanctum</span>
        </nav>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="min-w-0 lg:col-span-7"
          >
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-dc-cyan-bright uppercase">
              {WHY_SANCTUM_HERO.eyebrow}
            </p>

            <h1 className="mt-4 text-[34px] leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
              {WHY_SANCTUM_HERO.titleStart}{' '}
              <span className="text-dc-cyan-bright">
                {WHY_SANCTUM_HERO.titleHighlight}
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-dc-text-muted sm:text-lg">
              {WHY_SANCTUM_HERO.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button size="lg" variant="primary" onClick={() => navigate('/guardient')}>
                <span>Explore Guardient (Free)</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="secondary" onClick={() => navigate('/products')}>
                <span>Browse All 8 Modules</span>
              </Button>
            </div>
          </motion.div>

          {/* Right / Mobile Below: 3D Spatial Containment Environment */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#06090f]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-3">
                <span className="font-mono text-[10px] tracking-[0.16em] text-dc-cyan-bright uppercase">
                  SPATIAL ENCLAVE MODEL
                </span>
                <div className="inline-flex rounded-full border border-white/12 bg-black/50 p-0.5">
                  <button
                    type="button"
                    onClick={() => setContainmentActive(false)}
                    className={cn(
                      'inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase transition-colors',
                      !containmentActive
                        ? 'bg-rose-500/20 text-rose-300'
                        : 'text-dc-text-muted hover:text-white',
                    )}
                  >
                    <ShieldAlert className="h-3 w-3" />
                    <span>Exposed</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setContainmentActive(true)}
                    className={cn(
                      'inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase transition-colors',
                      containmentActive
                        ? 'bg-dc-cyan/20 text-dc-cyan-bright'
                        : 'text-dc-text-muted hover:text-white',
                    )}
                  >
                    <ShieldCheck className="h-3 w-3" />
                    <span>Sanctum</span>
                  </button>
                </div>
              </div>

              {show3D ? (
                <Suspense fallback={<div className="h-[280px] sm:h-[340px]" />}>
                  <SpatialPrivacyCanvas
                    containmentActive={containmentActive}
                    onFallback={() => setWebglFailed(true)}
                  />
                </Suspense>
              ) : (
                <img
                  src="/images/threats/exposed_identity.png"
                  alt="Sanctum spatial privacy containment"
                  className="h-[280px] w-full object-cover sm:h-[340px]"
                />
              )}

              <div className="border-t border-white/[0.08] px-4 py-3 font-mono text-[10px] tracking-wider text-dc-text-subtle uppercase">
                {containmentActive
                  ? 'Four local boundary layers isolating on-device data'
                  : 'Unprotected attack surface exposing telemetry & identity'}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
