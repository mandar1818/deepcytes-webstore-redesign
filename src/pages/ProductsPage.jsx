import { Suspense, lazy, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Play,
  Plus,
  Search,
  Smartphone,
  X,
} from 'lucide-react'
import { SANCTUM_MODULES } from '../data/sanctumData'
import { useStore } from '../context/useStore'
import { cn } from '../utils/cn'
import { Button, Container } from '../components/ui'
import { ProductCard } from '../components/products/ProductCard'

const ProductArtifactCanvas = lazy(() => import('../components/products/ProductArtifactCanvas'))

const FILTERS = [
  { id: 'all', label: 'All Modules' },
  { id: 'free', label: 'Free Access' },
  { id: 'paid', label: 'Pro Modules' },
]

/**
 * Sanctum Core Ecosystem catalog page with underline filter tabs, live search, and currency sync.
 */
export function ProductsPage() {
  const { navigate, currency, openDemo, addToCart, cartItems, setIsCartOpen } = useStore()
  const prefersReducedMotion = useReducedMotion()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [inspectedId, setInspectedId] = useState(SANCTUM_MODULES[0].id)
  const [webglFailed, setWebglFailed] = useState(false)

  const inspectedIndex = SANCTUM_MODULES.findIndex((m) => m.id === inspectedId)
  const inspectedModule =
    SANCTUM_MODULES[inspectedIndex] || SANCTUM_MODULES[0]
  const inspectedInCart = cartItems.some((item) => item.id === inspectedModule.id)
  const show3D = !prefersReducedMotion && !webglFailed

  const cycleInspected = (dir) => {
    const idx = (inspectedIndex + dir + SANCTUM_MODULES.length) % SANCTUM_MODULES.length
    setInspectedId(SANCTUM_MODULES[idx].id)
  }

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SANCTUM_MODULES.filter((mod) => {
      if (filter === 'free' && !mod.isFree) return false
      if (filter === 'paid' && mod.isFree) return false
      if (!q) return true
      return (
        mod.name.toLowerCase().includes(q) ||
        mod.description.toLowerCase().includes(q) ||
        mod.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [query, filter])

  const counts = useMemo(
    () => ({
      all: SANCTUM_MODULES.length,
      free: SANCTUM_MODULES.filter((m) => m.isFree).length,
      paid: SANCTUM_MODULES.filter((m) => !m.isFree).length,
    }),
    [],
  )

  return (
    <section className="relative py-12 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.09),transparent_75%)]"
      />

      <Container className="relative">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 font-mono text-xs text-dc-text-subtle">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="cursor-pointer transition-colors hover:text-dc-cyan-bright"
          >
            Sanctum Suite
          </button>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-dc-text">Our Products</span>
        </nav>

        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-dc-cyan-bright uppercase">
              8-LAYER DEFENSE CATALOG
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-white sm:text-5xl">
              Sanctum Core{' '}
              <span className="text-dc-cyan-bright">Ecosystem</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-dc-text-muted">
              Deploy secure mobile enclaves, cryptographic network shields, and live forensic scanners directly to your device.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/guardient')}
            className="group inline-flex shrink-0 cursor-pointer items-center gap-2 text-sm font-semibold text-dc-cyan-bright transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright"
          >
            <span>Inspect Flagship: Guardient</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </motion.div>

        {/* Borderless Filter Tabs & Inline Search */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-b border-dc-border pb-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-5">
            {FILTERS.map((item) => {
              const isActive = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={cn(
                    'relative cursor-pointer pb-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright',
                    isActive
                      ? 'text-white'
                      : 'text-dc-text-muted hover:text-white',
                  )}
                >
                  <span>{item.label}</span>
                  <span className="ml-1.5 font-mono text-xs text-dc-text-subtle">
                    ({counts[item.id]})
                  </span>
                  {isActive && (
                    <span className="absolute right-0 -bottom-[17px] left-0 h-0.5 bg-dc-cyan-bright" />
                  )}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-dc-text-subtle" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search modules or tags..."
                aria-label="Search modules or tags"
                className="h-10 w-full rounded-lg border border-dc-border bg-dc-surface pr-8 pl-9 text-sm text-white placeholder:text-dc-text-subtle focus:border-dc-cyan/60 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-dc-text-subtle hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <span className="hidden font-mono text-xs text-dc-text-subtle lg:inline-block">
              {currency}
            </span>
          </div>
        </div>

        {/* Interactive 3D Module Artifact Stage */}
        {filter === 'all' && !query.trim() && inspectedModule && (
          <div className="mt-10 grid items-center gap-8 border-b border-white/[0.08] pb-12 lg:grid-cols-12 lg:gap-12">
            {/* Left: Interactive 3D Artifact Canvas */}
            <div className="min-w-0 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#06090f]">
                <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-dc-cyan-bright uppercase">
                    3D ARTIFACT · LAYER {inspectedModule.layer}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => cycleInspected(-1)}
                      aria-label="Previous 3D product"
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/12 text-dc-text-muted transition-colors hover:border-dc-cyan/50 hover:text-white"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => cycleInspected(1)}
                      aria-label="Next 3D product"
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/12 text-dc-text-muted transition-colors hover:border-dc-cyan/50 hover:text-white"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {show3D ? (
                  <Suspense fallback={<div className="h-[250px] sm:h-[290px]" />}>
                    <ProductArtifactCanvas
                      moduleId={inspectedModule.id}
                      onFallback={() => setWebglFailed(true)}
                    />
                  </Suspense>
                ) : (
                  <div className="flex h-[250px] items-center justify-center p-6 sm:h-[290px]">
                    <img
                      src={inspectedModule.image}
                      alt={inspectedModule.name}
                      className="h-32 w-32 rounded-2xl border border-white/15 object-cover"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between border-t border-white/[0.08] px-4 py-2.5 font-mono text-[10px] text-dc-text-subtle">
                  <span>{inspectedModule.shortName || inspectedModule.name}</span>
                  <span>Drag to rotate 3D model</span>
                </div>
              </div>
            </div>

            {/* Right: Inspected Module Details & Quick Selector */}
            <div className="min-w-0 space-y-6 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={inspectedModule.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                >
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span className="font-semibold tracking-[0.2em] text-dc-cyan-bright uppercase">
                      INSPECTING · LAYER {inspectedModule.layer}
                    </span>
                    <span className="text-dc-text-subtle">·</span>
                    <span className="text-white">
                      {inspectedModule.pricingPrefix ? `${inspectedModule.pricingPrefix} ` : ''}
                      {inspectedModule.formattedPrices[currency]}
                    </span>
                    <span className="text-dc-text-subtle">·</span>
                    <span className="inline-flex items-center gap-1 text-dc-text-muted">
                      <Smartphone className="h-3.5 w-3.5 text-dc-cyan-bright" />
                      {inspectedModule.platforms.join(' / ')}
                    </span>
                  </div>

                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {inspectedModule.name}
                  </h2>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-dc-text-muted sm:text-base">
                    {inspectedModule.description}
                  </p>

                  <p className="mt-3 font-mono text-[11px] text-dc-text-subtle">
                    {inspectedModule.tags.join('  ·  ')}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3.5">
                    {inspectedModule.id === 'guardient' ? (
                      <>
                        <Button size="md" variant="primary" onClick={() => navigate('/guardient')}>
                          <span>Inspect Guardient</span>
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                        <Button size="md" variant="secondary" onClick={() => openDemo(0)}>
                          <Play className="h-3.5 w-3.5 fill-current text-dc-cyan-bright" />
                          <span>Launch Interactive Demo</span>
                        </Button>
                      </>
                    ) : (
                      <>
                        {inspectedInCart ? (
                          <Button size="md" variant="secondary" onClick={() => setIsCartOpen(true)}>
                            <Check className="h-4 w-4 text-dc-cyan-bright" />
                            <span>In Cart · View</span>
                          </Button>
                        ) : (
                          <Button
                            size="md"
                            variant="primary"
                            onClick={() => addToCart(inspectedModule)}
                          >
                            <Plus className="h-4 w-4" />
                            <span>Add to Cart</span>
                          </Button>
                        )}
                        <Button size="md" variant="secondary" onClick={() => openDemo(0)}>
                          <Play className="h-3.5 w-3.5 fill-current text-dc-cyan-bright" />
                          <span>Launch Interactive Demo</span>
                        </Button>
                      </>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Quick Layer Pill Switcher */}
              <div className="flex gap-2 overflow-x-auto border-t border-white/[0.08] pt-4 [scrollbar-width:none]">
                {SANCTUM_MODULES.map((m) => {
                  const active = m.id === inspectedModule.id
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setInspectedId(m.id)}
                      className={cn(
                        'shrink-0 cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[11px] whitespace-nowrap transition-colors',
                        active
                          ? 'border-dc-cyan-bright/60 bg-dc-cyan/12 text-white'
                          : 'border-white/10 text-dc-text-muted hover:text-white',
                      )}
                    >
                      {m.layer} {m.shortName || m.name}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* Catalog Ledger */}
        {filteredModules.length > 0 ? (
          <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
            {filteredModules.map((mod) => (
              <ProductCard
                key={mod.id}
                module={mod}
                isInspected={mod.id === inspectedModule.id}
                onInspect3D={(m) => {
                  setFilter('all')
                  setQuery('')
                  setInspectedId(m.id)
                  window.scrollTo({ top: 180, behavior: 'smooth' })
                }}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 border-y border-dc-border py-14 text-center">
            <p className="text-base font-semibold text-white">No modules match your search.</p>
            <p className="mt-1.5 text-sm text-dc-text-muted">
              Try clearing your filter or searching for another capability tag.
            </p>
            <Button
              variant="secondary"
              size="sm"
              className="mt-5"
              onClick={() => {
                setQuery('')
                setFilter('all')
              }}
            >
              Reset Filters
            </Button>
          </div>
        )}
      </Container>
    </section>
  )
}
