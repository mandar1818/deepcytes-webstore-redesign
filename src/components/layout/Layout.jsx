import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, X } from 'lucide-react'
import { useStore } from '../../context/useStore'
import { CartDrawer } from './CartDrawer'
import { Footer } from './Footer'
import { LoginModal } from './LoginModal'
import { MobileNavDrawer } from './MobileNavDrawer'
import { Navbar } from './Navbar'

/**
 * Shared application shell combining responsive header, main content, drawers, toast, and footer.
 */
export function Layout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const { toast, dismissToast, setIsCartOpen } = useStore()

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip bg-dc-bg text-dc-text">
      <Navbar
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onOpenLogin={() => setLoginOpen(true)}
      />

      <main className="flex-1">{children}</main>

      <Footer />

      <MobileNavDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenLogin={() => setLoginOpen(true)}
      />

      <LoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
      />

      <CartDrawer />

      {/* Top-right non-blocking toast positioned clear of CartDrawer footer */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 right-4 left-4 z-[60] flex items-center gap-3 rounded-xl border border-dc-cyan/40 bg-dc-surface-elevated/95 px-4 py-3 shadow-xl shadow-black/60 backdrop-blur-md sm:left-auto sm:max-w-sm"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-dc-cyan-bright" />
            <p className="text-sm font-medium text-white">{toast.message}</p>
            <button
              type="button"
              onClick={() => {
                dismissToast()
                setIsCartOpen(true)
              }}
              className="ml-1 cursor-pointer font-mono text-xs font-semibold text-dc-cyan-bright hover:underline"
            >
              View
            </button>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="cursor-pointer text-dc-text-muted hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
