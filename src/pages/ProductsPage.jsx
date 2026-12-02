import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, Search, Shield, X } from 'lucide-react'
import { SANCTUM_MODULES } from '../data/sanctumData'
import { useStore } from '../context/useStore'
import { cn } from '../utils/cn'
import { Badge, Button, Container } from '../components/ui'
import { ProductCard } from '../components/products/ProductCard'

const FILTERS = [
  { id: 'all', label: 'All Modules' },
  { id: 'free', label: 'Free Access' },
  { id: 'paid', label: 'Pro Modules' },
]

/**
 * Redesigned Sanctum Core Ecosystem catalog page with live search, filtering, and currency sync.
 */
export function ProductsPage() {
  const { navigate, currency } = useStore()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')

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
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.1),rgba(59,130,246,0.05)_50%,transparent_80%)]"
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

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mx-auto max-w-3xl text-center"
        >
          <Badge icon={Shield} className="mb-4">
            8-LAYER DEFENSE CATALOG
          </Badge>
          <h1 className="text-3xl font-extrabold tracking-tight text-white uppercase sm:text-5xl">
            Sanctum Core{' '}
            <span className="bg-gradient-to-r from-dc-cyan-bright via-dc-cyan to-dc-blue bg-clip-text text-transparent">
              Ecosystem
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-dc-text-muted sm:text-base">
            Deploy secure mobile enclaves, cryptographic network shields, and live forensic scanners directly to your device.
          </p>
        </motion.div>

        {/* Search & Filter Controls */}
        <div className="mt-10 flex flex-col justify-between gap-4 rounded-2xl border border-dc-border bg-dc-surface/80 p-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((item) => {
              const isActive = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={cn(
                    'cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all',
                    isActive
                      ? 'border-dc-cyan/50 bg-dc-cyan/15 text-dc-cyan-bright'
                      : 'border-dc-border bg-dc-bg/60 text-dc-text-muted hover:border-dc-border-bright hover:text-white',
                  )}
                >
                  {item.label}{' '}
                  <span className="ml-1 font-mono text-[11px] opacity-80">
                    ({counts[item.id]})
                  </span>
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
                className="h-10 w-full rounded-xl border border-dc-border bg-dc-bg pr-8 pl-9 text-sm text-white placeholder:text-dc-text-subtle focus:border-dc-cyan/60 focus:outline-none"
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

            <span className="hidden rounded-lg border border-dc-border bg-dc-bg px-2.5 py-2 font-mono text-[11px] text-dc-text-muted lg:inline-block">
              {currency}
            </span>
          </div>
        </div>

        {/* Catalog Grid */}
        {filteredModules.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredModules.map((mod) => (
              <ProductCard key={mod.id} module={mod} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dc-border bg-dc-surface p-12 text-center">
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
