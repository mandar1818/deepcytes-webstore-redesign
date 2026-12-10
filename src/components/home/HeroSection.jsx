import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Play, Smartphone } from 'lucide-react'
import { HERO_CONTENT } from '../../data/sanctumData'
import { useStore } from '../../context/useStore'
import { Button, Container } from '../ui'
import { HeroMonolith3D } from './HeroMonolith3D'

gsap.registerPlugin(ScrollTrigger)

/**
 * Editorial Homepage hero pairing DeepCytes typography with a cursor/touch-reactive 3D Sanctum monolith.
 */
export function HeroSection() {
  const { navigate, openDemo } = useStore()
  const prefersReducedMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const monolithRef = useRef(null)
  const scrollProgressRef = useRef(0)

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !monolithRef.current) return
    const ctx = gsap.context(() => {
      gsap.to(monolithRef.current, {
        y: 28,
        scale: 0.96,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress
          },
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [prefersReducedMotion])

  const scrollToEcosystem = () => {
    const el = document.getElementById('ecosystem')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#04060a] pt-8 pb-14 sm:pt-12 sm:pb-16 lg:flex lg:min-h-[calc(100svh-72px)] lg:items-center lg:py-10"
    >
      {/* Subtle architectural top vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-32 h-[420px] bg-[radial-gradient(ellipse_at_65%_0%,rgba(6,182,212,0.1),transparent_70%)]"
      />

      <Container className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left: Crisp Typographic Value Proposition */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="min-w-0 text-left lg:col-span-5 xl:col-span-6"
        >
          <p className="font-mono text-[11px] font-medium tracking-[0.22em] text-dc-cyan-bright uppercase sm:text-xs">
            {HERO_CONTENT.eyebrow}
          </p>

          <h1 className="mt-4 text-[32px] leading-[1.08] font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[54px] lg:leading-[1.04]">
            {HERO_CONTENT.titleStart}
            <span className="text-dc-cyan-bright">{HERO_CONTENT.titleHighlight}</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-dc-text-muted sm:text-lg">
            {HERO_CONTENT.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button size="lg" variant="primary" onClick={() => navigate('/products')}>
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>

            <Button size="lg" variant="secondary" onClick={scrollToEcosystem}>
              <span>{HERO_CONTENT.secondaryCta}</span>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.08] pt-5 text-xs text-dc-text-subtle">
            <span className="inline-flex items-center gap-2 font-medium text-dc-text-muted">
              <Smartphone className="h-3.5 w-3.5 text-dc-cyan-bright" />
              {HERO_CONTENT.platforms}
            </span>
            <span aria-hidden="true" className="text-white/15">
              /
            </span>
            <button
              type="button"
              onClick={() => openDemo(0)}
              className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-dc-cyan-bright transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright"
            >
              <Play className="h-3 w-3 fill-current" />
              <span>Interactive Guardient Demo</span>
            </button>
          </div>
        </motion.div>

        {/* Right / Mobile Below: Real Three.js 3D Monolith + Spatial Threat Nodes */}
        <motion.div
          ref={monolithRef}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
          className="flex min-w-0 justify-center lg:col-span-7 xl:col-span-6"
        >
          <HeroMonolith3D scrollProgressRef={scrollProgressRef} />
        </motion.div>
      </Container>
    </section>
  )
}
