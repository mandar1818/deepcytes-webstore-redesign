import { motion } from 'framer-motion'
import { ArrowRight, ChevronRight, ShieldAlert } from 'lucide-react'
import { WHY_SANCTUM_HERO } from '../../data/whySanctumData'
import { useStore } from '../../context/useStore'
import { Badge, Button, Container } from '../ui'

/**
 * Why Sanctum hero introducing the mobile threat reality and Sanctum Core mission.
 */
export function WhySanctumHero() {
  const { navigate } = useStore()

  return (
    <section className="relative overflow-hidden border-b border-dc-border/70 py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-28 h-96 bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.14),rgba(59,130,246,0.06)_48%,transparent_75%)]"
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

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl"
        >
          <Badge icon={ShieldAlert} className="mb-5">
            {WHY_SANCTUM_HERO.eyebrow}
          </Badge>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
            {WHY_SANCTUM_HERO.titleStart}{' '}
            <span className="bg-gradient-to-r from-dc-cyan-bright via-dc-cyan to-dc-blue bg-clip-text text-transparent">
              {WHY_SANCTUM_HERO.titleHighlight}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-dc-text-muted sm:text-lg">
            {WHY_SANCTUM_HERO.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button size="lg" variant="primary" onClick={() => navigate('/guardient')}>
              <span>Explore Guardient (Free)</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="secondary" onClick={() => navigate('/products')}>
              <span>Browse All 8 Modules</span>
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
