import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useStore } from '../../context/useStore'
import { Button } from '../ui'

/**
 * Slide-over shopping cart drawer with live currency subtotal and non-blocking controls.
 */
export function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    formatAmount,
    currency,
    navigate,
  } = useStore()

  useEffect(() => {
    if (!isCartOpen) return
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsCartOpen(false)
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [isCartOpen, setIsCartOpen])

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-dc-border bg-dc-bg shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-dc-border px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-dc-cyan-bright" />
                <h2 className="text-base font-semibold text-white">
                  Shopping Cart
                  <span className="ml-2 font-mono text-xs text-dc-text-muted">
                    ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close shopping cart"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-dc-border-bright bg-dc-surface-elevated text-dc-text-muted transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-4 overflow-y-auto p-6">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-dc-border-bright bg-dc-surface-elevated text-dc-cyan-bright">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="mt-4 text-base font-semibold text-white">Your cart is empty</p>
                  <p className="mt-1.5 max-w-xs text-sm text-dc-text-muted">
                    Browse the Sanctum Core modules to add protection tools to your bundle.
                  </p>
                  <Button
                    variant="secondary"
                    size="md"
                    className="mt-6"
                    onClick={() => {
                      setIsCartOpen(false)
                      navigate('/products')
                    }}
                  >
                    Browse Products
                  </Button>
                </div>
              ) : (
                cartItems.map((item) => {
                  const unitPrice = item.prices[currency] || 0
                  return (
                    <div
                      key={item.id}
                      className="flex items-start gap-4 rounded-xl border border-dc-border bg-dc-surface p-4"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-14 w-14 shrink-0 rounded-xl border border-dc-border-bright object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="truncate text-sm font-semibold text-white">
                              {item.name}
                            </h3>
                            <p className="text-xs text-dc-cyan-bright">{item.publisher}</p>
                          </div>
                          <span className="font-mono text-sm font-semibold text-white">
                            {unitPrice === 0 ? 'Free' : formatAmount(unitPrice * item.quantity)}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          {item.isFree ? (
                            <span className="rounded-md border border-dc-border bg-dc-surface-elevated px-2.5 py-1 font-mono text-[11px] text-dc-text-muted">
                              Free License
                            </span>
                          ) : (
                            <div className="inline-flex items-center rounded-lg border border-dc-border-bright bg-dc-surface-elevated">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, -1)}
                                aria-label={`Decrease quantity for ${item.name}`}
                                className="flex h-7 w-7 cursor-pointer items-center justify-center text-dc-text-muted hover:text-white"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-7 text-center font-mono text-xs font-semibold text-white">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, 1)}
                                aria-label={`Increase quantity for ${item.name}`}
                                className="flex h-7 w-7 cursor-pointer items-center justify-center text-dc-text-muted hover:text-white"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          )}

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-rose-400 transition-colors hover:text-rose-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                })
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="space-y-4 border-t border-dc-border bg-dc-surface/70 p-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-dc-text-muted">Estimated Subtotal ({currency})</span>
                  <span className="font-mono text-lg font-bold text-dc-cyan-bright">
                    {formatAmount(subtotal)}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-dc-text-subtle">
                  Prototype bundle preview. Final license checkout and account provisioning take place on webstore.deepcytes.io.
                </p>
                <div className="flex gap-2.5">
                  <Button variant="secondary" size="md" onClick={clearCart} className="shrink-0">
                    Clear
                  </Button>
                  <Button
                    variant="primary"
                    size="md"
                    className="flex-1"
                    onClick={() => {
                      setIsCartOpen(false)
                      navigate('/products')
                    }}
                  >
                    Continue Exploring
                  </Button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
