import { motion } from 'framer-motion'
import { ArrowRight, Box, Check, Plus, Smartphone } from 'lucide-react'
import { useStore } from '../../context/useStore'
import { cn } from '../../utils/cn'
import { Button } from '../ui'

/**
 * Architectural catalog ledger row displaying verified DeepCytes module details, pricing, 3D inspect action, and cart actions.
 */
export function ProductCard({ module, isInspected = false, onInspect3D }) {
  const { currency, addToCart, cartItems, setIsCartOpen, navigate } = useStore()
  const inCart = cartItems.some((item) => item.id === module.id)
  const priceText = module.formattedPrices[currency]
  const isGuardient = module.id === 'guardient'

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'group grid gap-5 py-7 transition-colors md:grid-cols-12 md:items-center md:gap-6 md:px-3',
        isInspected ? 'bg-dc-cyan/[0.03]' : 'hover:bg-white/[0.015]',
      )}
    >
      {/* Left: Layer Index + Emblem Artwork + Identity */}
      <div className="flex items-start gap-4 md:col-span-4 md:items-center">
        <span className="hidden w-7 shrink-0 font-mono text-xs font-semibold text-dc-text-subtle sm:inline-block">
          {module.layer}
        </span>

        <img
          src={module.image}
          alt={module.name}
          className="h-14 w-14 shrink-0 rounded-xl border border-white/12 object-cover shadow-lg shadow-black/50 transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16"
        />

        <div className="min-w-0">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-dc-text-subtle uppercase sm:hidden">
            <span>LAYER {module.layer}</span>
            <span>·</span>
            <span>{module.platforms.join(' / ')}</span>
          </div>
          <h2 className="mt-0.5 text-lg font-bold tracking-tight text-white transition-colors group-hover:text-dc-cyan-bright">
            {module.name}
          </h2>
          <p className="mt-0.5 text-xs font-medium text-dc-cyan-bright">{module.publisher}</p>
        </div>
      </div>

      {/* Center: Description + Tags */}
      <div className="md:col-span-5">
        <p className="text-sm leading-relaxed text-dc-text-muted">{module.description}</p>
        <p className="mt-2.5 font-mono text-[11px] text-dc-text-subtle">
          {module.tags.join('  ·  ')}
        </p>
      </div>

      {/* Right: Platform + Currency Price + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-4 md:col-span-3 md:flex-col md:items-end md:justify-center md:border-t-0 md:pt-0 md:text-right">
        <div>
          <p className="hidden items-center justify-end gap-1.5 text-xs text-dc-text-subtle md:inline-flex">
            <Smartphone className="h-3.5 w-3.5 text-dc-cyan-bright" />
            <span>{module.platforms.join(' / ')}</span>
          </p>
          <p className="font-mono text-base font-bold text-white md:mt-1">
            {module.pricingPrefix ? `${module.pricingPrefix} ` : ''}
            <span className={module.isFree ? 'text-dc-cyan-bright' : 'text-white'}>
              {priceText}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {onInspect3D && (
            <button
              type="button"
              onClick={() => onInspect3D(module)}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright',
                isInspected ? 'text-dc-cyan-bright' : 'text-dc-text-muted hover:text-white',
              )}
            >
              <Box className="h-3.5 w-3.5" />
              <span>{isInspected ? 'In 3D Stage' : '3D View'}</span>
            </button>
          )}
          {isGuardient && (
            <button
              type="button"
              onClick={() => navigate('/guardient')}
              className="group/link inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-dc-cyan-bright transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright"
            >
              <span>Details</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5" />
            </button>
          )}
          {inCart ? (
            <Button variant="secondary" size="sm" onClick={() => setIsCartOpen(true)}>
              <Check className="h-3.5 w-3.5 text-dc-cyan-bright" />
              <span>In Cart · View</span>
            </Button>
          ) : (
            <Button
              variant={isGuardient ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => addToCart(module)}
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add to Cart</span>
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  )
}
