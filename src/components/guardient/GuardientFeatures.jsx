import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Cpu,
  LayoutDashboard,
  Lock,
  PackageCheck,
  Play,
  ShieldAlert,
  ShieldCheck,
  Sliders,
} from 'lucide-react'
import { GUARDIENT_FEATURES } from '../../data/guardientData'
import { useStore } from '../../context/useStore'
import { cn } from '../../utils/cn'
import { Container, SectionHeading } from '../ui'

const featureIcons = {
  'risk-engine': ShieldAlert,
  'permission-analytics': Lock,
  'source-audit': PackageCheck,
  'activity-monitor': Activity,
  'diagnostics-dashboard': LayoutDashboard,
  'component-inspector': Cpu,
  'permission-manager': Sliders,
  'integrity-shield': ShieldCheck,
}

const CATEGORIES = ['All', 'Risk & Trust', 'Permissions', 'Diagnostics']

/**
 * Interactive Capability Inspector allowing tabbed exploration of Guardient's 8 verified capabilities.
 */
export function GuardientFeatures() {
  const { openDemo } = useStore()
  const [category, setCategory] = useState('All')
  const [selectedId, setSelectedId] = useState(GUARDIENT_FEATURES[0].id)

  const filtered = useMemo(() => {
    if (category === 'All') return GUARDIENT_FEATURES
    return GUARDIENT_FEATURES.filter((f) => f.category === category)
  }, [category])

  const activeFeature =
    filtered.find((f) => f.id === selectedId) || filtered[0] || GUARDIENT_FEATURES[0]
  const activeIdx = filtered.findIndex((f) => f.id === activeFeature.id)
  const ActiveIcon = featureIcons[activeFeature.id] || ShieldCheck

  const handleCategoryChange = (cat) => {
    setCategory(cat)
    const nextList =
      cat === 'All'
        ? GUARDIENT_FEATURES
        : GUARDIENT_FEATURES.filter((f) => f.category === cat)
    if (nextList.length > 0) setSelectedId(nextList[0].id)
  }

  const goPrev = () => {
    const idx = activeIdx > 0 ? activeIdx - 1 : filtered.length - 1
    setSelectedId(filtered[idx].id)
  }
  const goNext = () => {
    const idx = activeIdx < filtered.length - 1 ? activeIdx + 1 : 0
    setSelectedId(filtered[idx].id)
  }

  return (
    <section className="border-t border-white/[0.08] bg-[#06090f] py-16 sm:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="CORE CAPABILITIES"
            title="Detailed"
            highlight="Features"
            subtitle="Every scanner, inspector, and permission control built into Guardient."
          />

          <div className="flex gap-5 overflow-x-auto pb-1 [scrollbar-width:none]">
            {CATEGORIES.map((cat) => {
              const isActive = category === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={cn(
                    'relative shrink-0 cursor-pointer pb-2 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright',
                    isActive ? 'text-white' : 'text-dc-text-muted hover:text-white',
                  )}
                >
                  {cat}
                  {isActive && (
                    <span className="absolute right-0 bottom-0 left-0 h-0.5 bg-dc-cyan-bright lg:-bottom-[25px]" />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive Split Inspector (Desktop) / Compact Tap Pills + Detail (Mobile) */}
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Index List */}
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-5">
            {filtered.map((feat) => {
              const Icon = featureIcons[feat.id] || ShieldCheck
              const isActive = feat.id === activeFeature.id
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => setSelectedId(feat.id)}
                  className={cn(
                    'group flex w-full cursor-pointer items-center justify-between gap-3 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright',
                    isActive ? 'text-white' : 'text-dc-text-muted hover:text-white',
                  )}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={cn(
                        'font-mono text-[11px] font-semibold',
                        isActive ? 'text-dc-cyan-bright' : 'text-dc-text-subtle',
                      )}
                    >
                      {feat.number}
                    </span>
                    <Icon
                      className={cn(
                        'h-4 w-4 shrink-0',
                        isActive ? 'text-dc-cyan-bright' : 'text-dc-text-subtle',
                      )}
                    />
                    <span className="truncate text-sm font-semibold sm:text-base">
                      {feat.title}
                    </span>
                  </div>
                  <ArrowRight
                    className={cn(
                      'h-4 w-4 shrink-0 transition-transform',
                      isActive
                        ? 'translate-x-0.5 text-dc-cyan-bright'
                        : 'text-dc-text-subtle opacity-0 group-hover:opacity-100',
                    )}
                  />
                </button>
              )
            })}
          </div>

          {/* Focal Capability Detail */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFeature.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="border-l-2 border-dc-cyan-bright pl-5 sm:pl-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-dc-cyan-bright uppercase">
                    <ActiveIcon className="h-4 w-4" />
                    <span>
                      {activeFeature.number} · {activeFeature.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous capability"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/12 text-dc-text-muted transition-colors hover:border-dc-cyan/50 hover:text-white"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next capability"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/12 text-dc-text-muted transition-colors hover:border-dc-cyan/50 hover:text-white"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {activeFeature.title}
                </h3>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-dc-text-muted">
                  {activeFeature.description}
                </p>

                {/* Feature Walkthrough Progress + Interactive Screen Link */}
                <div className="mt-6 space-y-4">
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.07]">
                    <motion.div
                      initial={false}
                      animate={{ width: `${((activeIdx + 1) / filtered.length) * 100}%` }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="h-full rounded-full bg-dc-cyan-bright"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-xs text-dc-text-subtle">
                      {activeIdx + 1} / {filtered.length} capabilities · Runs locally on Android
                    </p>
                    <button
                      type="button"
                      onClick={() => openDemo(activeIdx % 5)}
                      className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-semibold text-dc-cyan-bright transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      <span>Preview UI in Interactive Demo</span>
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
