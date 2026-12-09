import { useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { CheckCircle2, X } from 'lucide-react'
import { useStore } from '../../context/useStore'
import { CartDrawer } from './CartDrawer'
import { Footer } from './Footer'
import { LoginModal } from './LoginModal'
import { MobileNavDrawer } from './MobileNavDrawer'
import { Navbar } from './Navbar'
import { GuardientDemoModal } from '../shared/GuardientDemoModal'

/**
 * Shared application shell combining responsive header, main content, drawers, toast, and footer.
 */
export function Layout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const { toast, dismissToast, setIsCartOpen } = useStore()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip bg-dc-bg text-dc-text">
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-dc-cyan-bright via-dc-cyan to-dc-blue opacity-80"
      />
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

      <GuardientDemoModal />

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
