import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, LogIn, ShoppingBag, X } from 'lucide-react'
import { CURRENCIES } from '../../data/sanctumData'
import { useStore } from '../../context/useStore'
import { cn } from '../../utils/cn'
import { Button, SanctumMark } from '../ui'

/**
 * Tablet/mobile navigation drawer containing all navigation links, currency selector, cart, and login.
 */
export function MobileNavDrawer({ isOpen, onClose, onOpenLogin }) {
  const {
    currentPath,
    navigate,
    currency,
    setCurrency,
    totalCount,
    setIsCartOpen,
  } = useStore()

  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', handleEsc)
    }
  }, [isOpen, onClose])

  const handleNav = (path, section = null) => {
    onClose()
    navigate(path, section)
  }

  const links = [
    {
      label: 'Ecosystem',
      path: '/',
      section: null,
      active: currentPath === '/',
    },
    {
      label: 'Why Sanctum',
      path: '/why-sanctum',
      section: null,
      active: currentPath === '/why-sanctum',
    },
    {
      label: 'For You',
      path: '/',
      section: 'ecosystem',
      active: false,
    },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed inset-y-0 right-0 flex w-full max-w-[320px] flex-col overflow-y-auto border-l border-dc-border bg-dc-bg p-6 shadow-2xl sm:max-w-sm"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-dc-border pb-4">
              <button
                type="button"
                onClick={() => handleNav('/')}
                className="flex cursor-pointer items-center gap-2.5 text-left"
              >
                <SanctumMark className="h-6 w-6 text-white" />
                <span className="text-xs font-bold tracking-[0.16em] text-white uppercase">
                  SANCTUM SUITE
                </span>
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-dc-border-bright bg-dc-surface-elevated text-dc-text-muted transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Primary Navigation Links */}
            <nav aria-label="Mobile Navigation" className="mt-6 flex flex-col gap-2">
              {links.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNav(item.path, item.section)}
                  className={cn(
                    'flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-left text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright',
                    item.active
                      ? 'border-dc-cyan/40 bg-dc-cyan/12 text-white'
                      : 'border-transparent text-dc-text-muted hover:border-dc-border hover:bg-dc-surface hover:text-white',
                  )}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 text-dc-cyan-bright opacity-75" />
                </button>
              ))}
            </nav>

            {/* Currency Switcher */}
            <div className="mt-6 border-t border-dc-border pt-6">
              <p className="mb-3 font-mono text-xs tracking-wider text-dc-text-subtle uppercase">
                Currency
              </p>
              <div className="grid grid-cols-3 gap-2">
                {Object.values(CURRENCIES).map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setCurrency(item.code)}
                    className={cn(
                      'cursor-pointer rounded-xl border py-2.5 font-mono text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright',
                      currency === item.code
                        ? 'border-dc-cyan/50 bg-dc-cyan/15 text-dc-cyan-bright'
                        : 'border-dc-border bg-dc-surface text-dc-text-muted hover:text-white',
                    )}
                  >
                    {item.code} {item.symbol}
                  </button>
                ))}
              </div>
            </div>

            {/* Utility Actions: Cart & Login */}
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-dc-border pt-6">
              <button
                type="button"
                onClick={() => {
                  onClose()
                  setIsCartOpen(true)
                }}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dc-border-bright bg-dc-surface-elevated py-3 text-sm font-medium text-white transition-colors hover:border-dc-cyan/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
              >
                <ShoppingBag className="h-4 w-4 text-dc-cyan-bright" />
                <span>Cart</span>
                {totalCount > 0 && (
                  <span className="rounded-full bg-dc-cyan px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-950">
                    {totalCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose()
                  onOpenLogin()
                }}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dc-border-bright bg-dc-surface-elevated py-3 text-sm font-medium text-white transition-colors hover:border-dc-cyan/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
              >
                <LogIn className="h-4 w-4 text-dc-text-muted" />
                <span>Login</span>
              </button>
            </div>

            {/* Our Products Primary CTA */}
            <div className="mt-auto pt-6">
              <Button
                variant="primary"
                size="lg"
                onClick={() => handleNav('/products')}
                className={cn(
                  'w-full',
                  currentPath === '/products' &&
                    'ring-2 ring-dc-cyan-bright/60 ring-offset-2 ring-offset-dc-bg',
                )}
              >
                <span>Our Products</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
