import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Activity,
  Cpu,
  LayoutDashboard,
  Lock,
  PackageCheck,
  ShieldAlert,
  ShieldCheck,
  Sliders,
} from 'lucide-react'
import { GUARDIENT_FEATURES } from '../../data/guardientData'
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
 * Clean visual grid of Guardient's 8 verified capabilities with category filters.
 */
export function GuardientFeatures() {
  const [category, setCategory] = useState('All')

  const filtered = useMemo(() => {
    if (category === 'All') return GUARDIENT_FEATURES
    return GUARDIENT_FEATURES.filter((f) => f.category === category)
  }, [category])

  return (
    <section className="border-b border-dc-border/70 py-14 sm:py-16">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="CORE CAPABILITIES"
            title="Detailed"
            highlight="Features"
            subtitle="Every scanner, inspector, and permission control built into Guardient."
          />

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  'cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all',
                  category === cat
                    ? 'border-dc-cyan/50 bg-dc-cyan/15 text-dc-cyan-bright'
                    : 'border-dc-border bg-dc-surface text-dc-text-muted hover:border-dc-border-bright hover:text-white',
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((feat) => {
            const Icon = featureIcons[feat.id] || ShieldCheck
            return (
              <motion.div
                key={feat.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="flex gap-4 rounded-2xl border border-dc-border bg-dc-surface p-6 transition-colors hover:border-dc-cyan/40 hover:bg-dc-surface-elevated/70"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-dc-cyan/30 bg-dc-cyan/10 text-dc-cyan-bright">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold text-dc-text-subtle">
                      {feat.number}
                    </span>
                    <span className="rounded-md border border-dc-border bg-dc-bg px-2 py-0.5 font-mono text-[10px] text-dc-cyan-bright">
                      {feat.category}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-white sm:text-lg">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-dc-text-muted">
                    {feat.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
