import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ChevronRight,
  Database,
  Eye,
  Link2,
  PhoneOff,
  Radar,
  ShieldCheck,
  Smartphone,
  UserX,
} from 'lucide-react'
import { HERO_CONTENT } from '../../data/sanctumData'
import { useStore } from '../../context/useStore'
import { cn } from '../../utils/cn'
import { Badge, Button, Container, SanctumMark } from '../ui'

const vectorIcons = {
  tracking: Radar,
  'scam-calls': PhoneOff,
  'malicious-links': Link2,
  surveillance: Eye,
  'data-leaks': Database,
  identity: UserX,
}

/**
 * Homepage hero with asymmetric cybersecurity layout and interactive device shield telemetry.
 */
export function HeroSection() {
  const { navigate } = useStore()
  const [activeVectorId, setActiveVectorId] = useState(HERO_CONTENT.vectors[0].id)
  const activeVector =
    HERO_CONTENT.vectors.find((v) => v.id === activeVectorId) || HERO_CONTENT.vectors[0]

  const scrollToEcosystem = () => {
    const el = document.getElementById('ecosystem')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="relative overflow-hidden border-b border-dc-border/70 py-16 sm:py-20 lg:py-24">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-32 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.13),rgba(59,130,246,0.06)_48%,transparent_75%)]"
      />

      <Container className="relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="lg:col-span-6"
        >
          <Badge icon={ShieldCheck} className="mb-6">
            {HERO_CONTENT.eyebrow}
          </Badge>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
            {HERO_CONTENT.titleStart}
            <span className="bg-gradient-to-r from-dc-cyan-bright via-dc-cyan to-dc-blue bg-clip-text text-transparent">
              {HERO_CONTENT.titleHighlight}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-dc-text-muted sm:text-lg">
            {HERO_CONTENT.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button size="lg" variant="primary" onClick={() => navigate('/products')}>
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>

            <Button size="lg" variant="secondary" onClick={scrollToEcosystem}>
              <span>{HERO_CONTENT.secondaryCta}</span>
              <ChevronRight className="h-4 w-4 text-dc-cyan-bright" />
            </Button>
          </div>

          <div className="mt-7 flex items-center gap-2.5 font-mono text-xs tracking-wider text-dc-text-subtle uppercase">
            <Smartphone className="h-4 w-4 text-dc-cyan-bright" />
            <span>{HERO_CONTENT.platforms}</span>
          </div>
        </motion.div>

        {/* Right Interactive Sanctum Shield Visual */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
          className="lg:col-span-6"
        >
          <div className="relative rounded-2xl border border-dc-border-bright bg-dc-surface/90 p-5 shadow-2xl shadow-black/60 sm:p-7">
            <div className="grid items-center gap-6 sm:grid-cols-12">
              {/* Device Core Silhouette */}
              <div className="flex justify-center sm:col-span-5">
                <div className="relative flex h-64 w-36 flex-col items-center justify-center rounded-[28px] border border-dc-border-bright bg-gradient-to-b from-dc-surface-elevated to-dc-bg p-4 shadow-[0_0_40px_-12px_rgba(6,182,212,0.3)]">
                  <div className="absolute top-2.5 h-1 w-10 rounded-full bg-dc-border-bright" />
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl border border-dc-cyan/40 bg-dc-cyan/10 text-white shadow-[0_0_24px_rgba(6,182,212,0.28)]"
                  >
                    <SanctumMark className="h-8 w-8" />
                  </motion.div>
                  <p className="mt-4 text-center font-mono text-[10px] tracking-[0.18em] text-dc-text-muted uppercase">
                    {HERO_CONTENT.deviceLabel}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    ACTIVE
                  </span>
                </div>
              </div>

              {/* 6 Threat Vector Selectors */}
              <div className="space-y-2.5 sm:col-span-7">
                <p className="font-mono text-[11px] tracking-[0.16em] text-dc-text-subtle uppercase">
                  Protected Surfaces · Inspect Layer
                </p>
                <div className="grid grid-cols-1 gap-2 xs:grid-cols-2 sm:grid-cols-1">
                  {HERO_CONTENT.vectors.map((vector) => {
                    const Icon = vectorIcons[vector.id] || ShieldCheck
                    const isActive = vector.id === activeVector.id
                    return (
                      <button
                        key={vector.id}
                        type="button"
                        onClick={() => setActiveVectorId(vector.id)}
                        className={cn(
                          'flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all',
                          isActive
                            ? 'border-dc-cyan/50 bg-dc-cyan/10 text-white shadow-[0_0_16px_-6px_rgba(6,182,212,0.45)]'
                            : 'border-dc-border bg-dc-surface-elevated/50 text-dc-text-muted hover:border-dc-border-bright hover:text-white',
                        )}
                      >
                        <span className="flex items-center gap-2.5 text-xs font-semibold tracking-wide uppercase">
                          <Icon
                            className={cn(
                              'h-4 w-4 shrink-0',
                              isActive ? 'text-dc-cyan-bright' : 'text-dc-text-subtle',
                            )}
                          />
                          <span>{vector.label}</span>
                        </span>
                        <span className="font-mono text-[10px] text-dc-cyan-bright">
                          {vector.linkedModule}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Active Vector Detail Bar */}
            <div className="mt-5 flex flex-col justify-between gap-3 rounded-xl border border-dc-border bg-dc-bg/80 px-4 py-3 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-dc-cyan-bright uppercase">
                  {activeVector.label} · {activeVector.linkedModule}
                </p>
                <p className="mt-0.5 text-xs text-dc-text-muted">{activeVector.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/products')}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 font-mono text-xs font-semibold text-white transition-colors hover:text-dc-cyan-bright"
              >
                <span>Open Catalog</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
