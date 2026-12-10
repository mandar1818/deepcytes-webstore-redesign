import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from 'lucide-react'
import { GUARDIENT_SCREENSHOTS } from '../../data/guardientData'
import { useStore } from '../../context/useStore'
import { cn } from '../../utils/cn'
import { Container } from '../ui'

/**
 * Interactive 5-screenshot horizontal gallery with prev/next controls, indicators, and lightbox.
 */
export function ScreenshotGallery() {
  const { openDemo } = useStore()
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const trackRef = useRef(null)

  const total = GUARDIENT_SCREENSHOTS.length

  const scrollToIndex = (index) => {
    const clamped = Math.max(0, Math.min(total - 1, index))
    setActiveIndex(clamped)
    const track = trackRef.current
    if (!track) return
    const card = track.children[clamped]
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
    }
  }

  useEffect(() => {
    if (lightboxIndex === null) return
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % total)
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + total) % total)
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [lightboxIndex, total])

  const activeLightboxItem =
    lightboxIndex !== null ? GUARDIENT_SCREENSHOTS[lightboxIndex] : null

  return (
    <section className="border-b border-dc-border/70 py-14 sm:py-16">
      <Container>
        {/* Header & Controls */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-dc-cyan-bright uppercase">
              IN-APP PREVIEWS
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
              Interface & Diagnostics Tour
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openDemo(activeIndex)}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-4 text-xs font-semibold text-white transition-colors hover:border-dc-cyan/50 hover:text-dc-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
            >
              <Play className="h-3 w-3 fill-current text-dc-cyan-bright" />
              <span>Interactive UI Mode</span>
            </button>
            <span className="font-mono text-xs text-dc-text-muted">
              {activeIndex + 1} / {total}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous screenshot"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-dc-border-bright bg-dc-surface-elevated text-white transition-colors hover:border-dc-cyan/60 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex + 1)}
                disabled={activeIndex === total - 1}
                aria-label="Next screenshot"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-dc-border-bright bg-dc-surface-elevated text-white transition-colors hover:border-dc-cyan/60 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Screenshot Track */}
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:thin]"
        >
          {GUARDIENT_SCREENSHOTS.map((shot, idx) => {
            const isSelected = idx === activeIndex
            return (
              <div
                key={shot.id}
                style={{ perspective: '1000px' }}
                className="w-[240px] shrink-0 snap-center sm:w-[255px]"
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx)
                    setLightboxIndex(idx)
                  }}
                  aria-label={`Open ${shot.title} screenshot in lightbox`}
                  className={cn(
                    'group relative block w-full cursor-pointer overflow-hidden rounded-2xl border bg-dc-surface text-left transition-all duration-300 hover:[transform:rotateY(-4deg)_rotateX(2deg)_translateY(-4px)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright',
                    isSelected
                      ? 'border-dc-cyan/60 shadow-[0_0_24px_-8px_rgba(6,182,212,0.4)]'
                      : 'border-dc-border hover:border-dc-border-bright',
                  )}
                >
                  <img
                    src={shot.src}
                    alt={shot.title}
                    className="aspect-[9/16] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                  <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </button>
                <p className="mt-3 text-sm font-semibold text-white">{shot.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-dc-text-muted">
                  {shot.caption}
                </p>
              </div>
            )
          })}
        </div>

        {/* Indicators */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {GUARDIENT_SCREENSHOTS.map((shot, idx) => (
            <button
              key={shot.id}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`Select screenshot ${idx + 1}: ${shot.title}`}
              className={cn(
                'h-2 cursor-pointer rounded-full transition-all',
                idx === activeIndex
                  ? 'w-7 bg-dc-cyan-bright'
                  : 'w-2 bg-dc-border-bright hover:bg-dc-text-muted',
              )}
            />
          ))}
        </div>
      </Container>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 flex max-h-[90dvh] w-full max-w-2xl flex-col items-center rounded-2xl border border-dc-border-bright bg-dc-surface-elevated p-5 shadow-2xl sm:p-6"
            >
              <div className="mb-4 flex w-full items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-dc-cyan-bright">
                    Screenshot {lightboxIndex + 1} of {total}
                  </p>
                  <h3 className="text-base font-bold text-white sm:text-lg">
                    {activeLightboxItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-dc-border bg-dc-surface text-dc-text-muted hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex w-full items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex - 1 + total) % total)}
                  aria-label="Previous lightbox image"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-dc-border-bright bg-dc-surface text-white hover:border-dc-cyan/60"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <img
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.title}
                  className="max-h-[65dvh] w-auto rounded-xl border border-dc-border object-contain shadow-xl"
                />

                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % total)}
                  aria-label="Next lightbox image"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-dc-border-bright bg-dc-surface text-white hover:border-dc-cyan/60"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-4 text-center text-sm text-dc-text-muted">
                {activeLightboxItem.caption}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
