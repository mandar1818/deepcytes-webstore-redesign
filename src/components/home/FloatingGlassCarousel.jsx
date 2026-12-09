import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Smartphone } from 'lucide-react'
import { SANCTUM_MODULES } from '../../data/sanctumData'
import { useStore } from '../../context/useStore'
import { cn } from '../../utils/cn'
import { Container } from '../ui'

const COUNT = SANCTUM_MODULES.length

function shortestCircularOffset(index, phase, total) {
  let diff = (index - phase) % total
  if (diff > total / 2) diff -= total
  if (diff < -total / 2) diff += total
  return diff
}

/**
 * Compact floating 3D translucent glass carousel showcasing verified Sanctum Core modules
 * with variable vertical heights, depth angles, specular shimmer, and mouse/touch drag scrubbing.
 */
export function FloatingGlassCarousel() {
  const { currency, navigate } = useStore()
  const prefersReducedMotion = useReducedMotion()

  const stageRef = useRef(null)
  const cardRefs = useRef([])
  const applyInstantRef = useRef(null)

  const [activeIndex, setActiveIndex] = useState(0)
  const activeIndexRef = useRef(0)

  const stateRef = useRef({
    phase: 0,
    targetPhase: 0,
    velocity: 0,
    isDragging: false,
    dragMoved: false,
    startX: 0,
    lastX: 0,
    isHovered: false,
    isVisible: true,
    pauseUntil: 0,
    spreadX: 290,
    floatAmp: 1,
    floatPhase: 0,
  })

  // Snap smoothly to a target index
  const goToIndex = useCallback((nextIdx) => {
    const normalized = ((nextIdx % COUNT) + COUNT) % COUNT
    const s = stateRef.current
    const diff = shortestCircularOffset(normalized, s.phase, COUNT)
    s.targetPhase = s.phase + diff
    s.velocity = 0
    s.pauseUntil = performance.now() + 4500
    activeIndexRef.current = normalized
    setActiveIndex(normalized)
    applyInstantRef.current?.()
  }, [])

  const goPrev = useCallback(() => {
    goToIndex(activeIndexRef.current - 1)
  }, [goToIndex])

  const goNext = useCallback(() => {
    goToIndex(activeIndexRef.current + 1)
  }, [goToIndex])

  // Continuous restrained 3D float + orbital motion + responsive spread geometry
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const updateSpread = () => {
      const w = stage.clientWidth || window.innerWidth
      stateRef.current.spreadX = w < 480 ? 225 : w < 900 ? 305 : 390
    }
    updateSpread()

    const ro = new ResizeObserver(updateSpread)
    ro.observe(stage)

    const io = new IntersectionObserver(
      ([entry]) => {
        stateRef.current.isVisible = entry.isIntersecting
      },
      { threshold: 0.05 },
    )
    io.observe(stage)

    let rafId = 0
    let lastTime = performance.now()

    const applyTransforms = () => {
      const s = stateRef.current
      const spreadX = s.spreadX

      for (let i = 0; i < COUNT; i++) {
        const el = cardRefs.current[i]
        if (!el) continue

        const d = shortestCircularOffset(i, s.phase, COUNT)
        const absD = Math.abs(d)

        if (absD > 2.45) {
          el.style.opacity = '0'
          el.style.pointerEvents = 'none'
          el.style.transform = 'translate3d(-50%, -50%, -480px) scale(0.7)'
          continue
        }

        const theta = d * 0.62
        const x = Math.sin(theta) * spreadX
        const z = (Math.cos(theta) - 1) * 260

        // Restrained height & angle variation per card + gentle independent float
        const baseYStagger = Math.sin(i * 1.85) * 11
        const floatY = prefersReducedMotion
          ? 0
          : Math.sin(s.floatPhase + i * 1.35) * 5.5 * s.floatAmp
        const y = baseYStagger + floatY + absD * 7

        const rotY = -d * 20
        const baseTiltZ = Math.sin(i * 2.15) * 1.35 * Math.min(1, absD * 0.9)
        const scale = Math.max(0.74, 1 - absD * 0.13)
        const opacity = absD < 0.35 ? 1 : Math.max(0.22, 0.78 - absD * 0.28)
        const zIdx = Math.round(100 - absD * 20)

        el.style.zIndex = String(zIdx)
        el.style.opacity = opacity.toFixed(3)
        el.style.pointerEvents = 'auto'
        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), ${z.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) rotateZ(${baseTiltZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`
      }
    }

    if (prefersReducedMotion) {
      const syncReducedTransforms = () => {
        const s = stateRef.current
        s.phase = s.targetPhase
        s.floatAmp = 0
        applyTransforms()
      }
      applyInstantRef.current = syncReducedTransforms
      syncReducedTransforms()
      return () => {
        applyInstantRef.current = null
        ro.disconnect()
        io.disconnect()
      }
    }

    const tick = (now) => {
      rafId = requestAnimationFrame(tick)
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      const s = stateRef.current
      if (!s.isVisible) return

      if (!s.isDragging) {
        const isPaused = s.isHovered || now < s.pauseUntil
        if (!isPaused) {
          // Subtle continuous restrained forward drift (~1 card every 9 seconds)
          s.targetPhase += dt * 0.11
        }
        const diffPhase = s.targetPhase - s.phase
        if (Math.abs(diffPhase) < 0.002 && isPaused) {
          s.phase = s.targetPhase
        } else {
          s.phase += diffPhase * Math.min(1, dt * 8.5)
        }

        const targetFloatAmp = isPaused ? 0 : 1
        s.floatAmp += (targetFloatAmp - s.floatAmp) * Math.min(1, dt * 7)
        if (s.floatAmp < 0.005 && targetFloatAmp === 0) s.floatAmp = 0
        s.floatPhase += dt * 0.9 * Math.max(0.15, s.floatAmp)
      }

      const nearest = ((Math.round(s.phase) % COUNT) + COUNT) % COUNT
      if (nearest !== activeIndexRef.current) {
        activeIndexRef.current = nearest
        setActiveIndex(nearest)
      }

      applyTransforms()
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      io.disconnect()
    }
  }, [prefersReducedMotion])

  // Mouse drag & touch swipe interactions
  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return
    const s = stateRef.current
    s.isDragging = true
    s.dragMoved = false
    s.startX = e.clientX
    s.lastX = e.clientX
    s.pauseUntil = performance.now() + 4500
  }

  useEffect(() => {
    const handlePointerMove = (e) => {
      const s = stateRef.current
      if (!s.isDragging) return
      const dx = e.clientX - s.lastX
      if (Math.abs(e.clientX - s.startX) > 6) {
        s.dragMoved = true
      }
      const dragScale = s.spreadX < 220 ? 180 : 250
      const deltaPhase = -dx / dragScale
      s.phase += deltaPhase
      s.targetPhase = s.phase
      s.velocity = deltaPhase
      s.lastX = e.clientX
    }

    const handlePointerUp = () => {
      const s = stateRef.current
      if (!s.isDragging) return
      s.isDragging = false
      const projected = s.phase + s.velocity * 2.2
      const snappedTarget = Math.round(projected)
      s.targetPhase = snappedTarget
      s.pauseUntil = performance.now() + 4500
      const normalized = ((snappedTarget % COUNT) + COUNT) % COUNT
      activeIndexRef.current = normalized
      setActiveIndex(normalized)
      applyInstantRef.current?.()
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerup', handlePointerUp)
    window.addEventListener('pointercancel', handlePointerUp)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerUp)
    }
  }, [])

  const handleCardClick = (idx, mod) => {
    if (stateRef.current.dragMoved) return
    if (idx === activeIndex) {
      navigate(mod.id === 'guardient' ? '/guardient' : '/products')
      return
    }
    goToIndex(idx)
  }

  const activeModule = SANCTUM_MODULES[activeIndex] || SANCTUM_MODULES[0]

  return (
    <section
      aria-label="Sanctum Suite floating 3D module carousel"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#04060a] py-12 sm:py-14"
    >
      <Container>
        {/* Compact Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-dc-cyan-bright uppercase">
              ECOSYSTEM MODULES
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
              Built for every mobile layer.
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end">
            <span className="font-mono text-xs text-dc-text-muted">
              {activeModule.layer} / 0{COUNT}
            </span>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous module card"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/14 bg-white/[0.02] text-dc-text-muted transition-colors hover:border-dc-cyan/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next module card"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/14 bg-white/[0.02] text-dc-text-muted transition-colors hover:border-dc-cyan/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive 3D Perspective Carousel Stage */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onMouseEnter={() => {
            stateRef.current.isHovered = true
          }}
          onMouseLeave={() => {
            stateRef.current.isHovered = false
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              e.preventDefault()
              goPrev()
            } else if (e.key === 'ArrowRight') {
              e.preventDefault()
              goNext()
            }
          }}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Sanctum Suite modules"
          style={{ perspective: '1400px', transformStyle: 'preserve-3d' }}
          className="relative mt-6 h-[270px] w-full cursor-grab touch-pan-y select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright active:cursor-grabbing sm:h-[290px]"
        >
          {SANCTUM_MODULES.map((mod, idx) => {
            const isActive = idx === activeIndex
            const priceLabel = mod.pricingPrefix
              ? `${mod.pricingPrefix} ${mod.formattedPrices[currency]}`
              : mod.formattedPrices[currency]

            return (
              <div
                key={mod.id}
                ref={(el) => {
                  cardRefs.current[idx] = el
                }}
                onClick={() => handleCardClick(idx, mod)}
                role="button"
                tabIndex={-1}
                aria-label={`${mod.name} — Layer ${mod.layer}`}
                style={{
                  top: '50%',
                  left: '50%',
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                }}
                className={cn(
                  'group absolute w-[264px] cursor-pointer overflow-hidden rounded-2xl border p-5 backdrop-blur-xl transition-[border-color,box-shadow] duration-300 sm:w-[304px] sm:p-6',
                  isActive
                    ? 'border-white/25 bg-[#08101a]/90 shadow-[0_24px_56px_-14px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.16)]'
                    : 'border-white/[0.1] bg-[#070b13]/72 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.8)]',
                )}
              >
                {/* Internal top glass edge reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/[0.08] via-white/[0.02] to-transparent"
                />

                {/* Restrained specular shimmer sweep on active glass card */}
                {isActive && !prefersReducedMotion && (
                  <div
                    aria-hidden="true"
                    className="dc-shimmer-sweep pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-dc-cyan-bright/[0.09] to-transparent"
                  />
                )}

                {/* Card Content (strictly non-italic, verified data) */}
                <div className="relative z-10 flex h-full flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] uppercase">
                      <span className={isActive ? 'text-dc-cyan-bright' : 'text-dc-text-subtle'}>
                        LAYER {mod.layer}
                      </span>
                      <span className="font-semibold text-white">{priceLabel}</span>
                    </div>

                    <div className="mt-3.5 flex items-center gap-3.5">
                      <img
                        src={mod.image}
                        alt={mod.name}
                        draggable={false}
                        className="h-12 w-12 shrink-0 rounded-xl border border-white/15 object-cover"
                      />
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-bold tracking-tight text-white">
                          {mod.shortName || mod.name}
                        </h3>
                        <p className="truncate text-[11px] font-medium text-dc-cyan-bright">
                          {mod.publisher}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3.5 line-clamp-2 text-xs leading-relaxed text-dc-text-muted sm:text-[13px]">
                      {mod.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/[0.09] pt-3 text-[11px]">
                    <span className="inline-flex items-center gap-1.5 font-mono text-dc-text-subtle">
                      <Smartphone className="h-3 w-3 text-dc-cyan-bright" />
                      {mod.platforms.join(' / ')}
                    </span>
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 font-semibold transition-colors',
                        isActive ? 'text-white group-hover:text-dc-cyan-bright' : 'text-dc-text-muted',
                      )}
                    >
                      <span>{isActive ? 'Explore' : 'Focus'}</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Subtle Bottom Control Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-3">
          <div className="flex items-center gap-1.5">
            {SANCTUM_MODULES.map((mod, idx) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => goToIndex(idx)}
                aria-label={`Focus ${mod.shortName || mod.name}`}
                className={cn(
                  'h-1.5 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright',
                  idx === activeIndex
                    ? 'w-6 bg-dc-cyan-bright'
                    : 'w-2 bg-white/18 hover:bg-white/40',
                )}
              />
            ))}
          </div>

          <p className="font-mono text-[10px] tracking-[0.14em] text-dc-text-subtle uppercase">
            Drag or swipe · Click centered module to open
          </p>
        </div>
      </Container>
    </section>
  )
}
