import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Layers, Plus } from 'lucide-react'
import { SANCTUM_MODULES } from '../../data/sanctumData'
import { useStore } from '../../context/useStore'
import { cn } from '../../utils/cn'
import { Badge, Button, Card, Container, SectionHeading } from '../ui'

/**
 * Sanctum Core introduction and interactive 8-layer ecosystem explorer.
 */
export function EcosystemSection() {
  const { navigate, currency, addToCart, cartItems } = useStore()
  const [activeId, setActiveId] = useState(SANCTUM_MODULES[0].id)
  const activeModule =
    SANCTUM_MODULES.find((m) => m.id === activeId) || SANCTUM_MODULES[0]
  const inCart = cartItems.some((item) => item.id === activeModule.id)

  const priceDisplay = activeModule.pricingPrefix
    ? `${activeModule.pricingPrefix} ${activeModule.formattedPrices[currency]}`
    : activeModule.formattedPrices[currency]

  return (
    <section id="ecosystem" className="py-20 sm:py-24">
      <Container>
        {/* Intro Header */}
        <div className="mx-auto max-w-2xl text-center">
          <Badge icon={Layers} variant="blue" className="mb-4">
            INTRODUCING SANCTUM CORE
          </Badge>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Sanctum Core
          </h2>
          <p className="mt-3 text-base text-dc-text-muted sm:text-lg">
            A personal cyber defense system.
          </p>
        </div>

        {/* 8-Layer Interactive Grid */}
        <div className="mt-16 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: Title + Active Module Inspector */}
          <div className="space-y-6 lg:col-span-5">
            <SectionHeading
              eyebrow="8 LAYERS. ONE MISSION."
              title="Reduce your digital attack"
              highlight="surface."
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <Card variant="accent" className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={activeModule.image}
                        alt={activeModule.name}
                        className="h-14 w-14 rounded-xl border border-dc-border-bright object-cover"
                      />
                      <div>
                        <p className="font-mono text-[11px] font-semibold tracking-wider text-dc-cyan-bright uppercase">
                          {activeModule.layer} // LAYER
                        </p>
                        <h3 className="mt-0.5 text-xl font-bold text-white">
                          {activeModule.name}
                        </h3>
                        <p className="text-xs text-dc-text-muted">{activeModule.publisher}</p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-lg border border-dc-border-bright bg-dc-surface-elevated px-2.5 py-1 font-mono text-xs font-semibold text-white">
                      {priceDisplay}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-dc-text-muted">
                    {activeModule.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {activeModule.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-dc-border bg-dc-bg px-2.5 py-1 font-mono text-[11px] text-dc-text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-dc-border pt-5">
                    <Button
                      variant={inCart ? 'secondary' : 'primary'}
                      size="md"
                      onClick={() => addToCart(activeModule)}
                    >
                      {inCart ? (
                        <>
                          <Check className="h-4 w-4 text-dc-cyan-bright" />
                          <span>In Cart</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </Button>

                    <Button
                      variant="secondary"
                      size="md"
                      onClick={() =>
                        navigate(activeModule.id === 'guardient' ? '/guardient' : '/products')
                      }
                    >
                      <span>
                        {activeModule.id === 'guardient' ? 'Explore Guardient' : 'View All Modules'}
                      </span>
                      <ArrowRight className="h-4 w-4 text-dc-cyan-bright" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: 8-Module Selector Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {SANCTUM_MODULES.map((mod) => {
              const isSelected = mod.id === activeModule.id
              const labelPrice = mod.pricingPrefix
                ? `${mod.pricingPrefix} ${mod.formattedPrices[currency]}`
                : mod.formattedPrices[currency]
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveId(mod.id)}
                  className={cn(
                    'flex cursor-pointer items-center gap-4 rounded-xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright',
                    isSelected
                      ? 'border-dc-cyan/60 bg-dc-surface-elevated shadow-[0_0_24px_-10px_rgba(6,182,212,0.5)]'
                      : 'border-dc-border bg-dc-surface hover:border-dc-border-bright hover:bg-dc-surface-elevated/60',
                  )}
                >
                  <img
                    src={mod.image}
                    alt={mod.name}
                    className="h-12 w-12 shrink-0 rounded-xl border border-dc-border-bright object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-wider text-dc-cyan-bright uppercase">
                        Layer {mod.layer}
                      </span>
                      <span className="font-mono text-[11px] text-dc-text-subtle">
                        {labelPrice}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-sm font-semibold text-white">
                      {mod.shortName || mod.name}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-dc-text-muted">
                      {mod.tags.slice(0, 2).join(' · ')}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
