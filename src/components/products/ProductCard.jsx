import { motion } from 'framer-motion'
import { Check, Plus, Smartphone } from 'lucide-react'
import { useStore } from '../../context/useStore'
import { cn } from '../../utils/cn'
import { Button } from '../ui'

/**
 * Product catalog card displaying verified DeepCytes module details, tags, pricing, and cart action.
 */
export function ProductCard({ module }) {
  const { currency, addToCart, cartItems, setIsCartOpen, navigate } = useStore()
  const inCart = cartItems.some((item) => item.id === module.id)
  const priceText = module.formattedPrices[currency]
  const isGuardient = module.id === 'guardient'

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={cn(
        'group flex flex-col justify-between rounded-2xl border border-dc-border bg-dc-surface p-6 transition-all duration-200 hover:border-dc-cyan/45 hover:bg-dc-surface-elevated/80 hover:shadow-[0_0_28px_-12px_rgba(6,182,212,0.35)]',
      )}
    >
      <div>
        {/* Card Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={module.image}
              alt={module.name}
              className="h-16 w-16 shrink-0 rounded-2xl border border-dc-border-bright object-cover shadow-md shadow-black/50"
            />
            <div>
              <span className="font-mono text-[10px] tracking-[0.16em] text-dc-text-subtle uppercase">
                Layer {module.layer}
              </span>
              <h2 className="mt-0.5 text-lg font-bold tracking-tight text-white">
                {module.name}
              </h2>
              <p className="text-xs font-medium text-dc-cyan-bright">{module.publisher}</p>
            </div>
          </div>

          <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-dc-border bg-dc-bg px-2.5 py-1 font-mono text-[10px] text-dc-text-muted">
            <Smartphone className="h-3 w-3 text-dc-cyan-bright" />
            <span>{module.platforms.join(' / ')}</span>
          </div>
        </div>

        {/* Description */}
        <p className="mt-5 text-sm leading-relaxed text-dc-text-muted">
          {module.description}
        </p>

        {/* Capability Tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {module.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-dc-border bg-dc-bg/80 px-2.5 py-1 font-mono text-[11px] text-dc-text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer */}
      <div className="mt-6 flex items-center justify-between gap-4 border-t border-dc-border pt-5">
        <div>
          <p className="font-mono text-[10px] tracking-[0.16em] text-dc-text-subtle uppercase">
            Pricing
          </p>
          <p className="mt-0.5 font-mono text-base font-bold text-white">
            {module.pricingPrefix ? `${module.pricingPrefix} ` : ''}
            <span className={module.isFree ? 'text-dc-cyan-bright' : 'text-white'}>
              {priceText}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          {isGuardient && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate('/guardient')}
            >
              <span>View Details</span>
            </Button>
          )}
          {inCart ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setIsCartOpen(true)}
            >
              <Check className="h-3.5 w-3.5 text-dc-cyan-bright" />
              <span>In Cart · View</span>
            </Button>
          ) : (
            <Button
              variant={isGuardient ? 'ghost' : 'primary'}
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
