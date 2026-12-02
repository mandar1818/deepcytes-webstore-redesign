import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Eye, EyeOff, Lock, Mail, X } from 'lucide-react'
import { Button, SanctumMark } from '../ui'

/**
 * Store Account Portal sign-in modal preserving the live DeepCytes Login experience.
 */
export function LoginModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submittedNote, setSubmittedNote] = useState(false)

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

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim() || !password.trim()) return
    setSubmittedNote(true)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Store Account Portal Sign In"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-dc-border-bright bg-dc-surface-elevated p-6 shadow-2xl shadow-black/70 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close login modal"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-dc-border bg-dc-surface text-dc-text-muted transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="text-center">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-dc-cyan/35 bg-dc-cyan/10 text-white">
                <SanctumMark className="h-6 w-6" />
              </div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-dc-cyan-bright uppercase">
                Store Account Portal
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white">Sign In</h2>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-1.5 block font-mono text-[11px] font-medium tracking-wider text-dc-text-muted uppercase"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-dc-text-subtle" />
                  <input
                    id="login-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      setSubmittedNote(false)
                    }}
                    placeholder="name@example.com"
                    className="h-11 w-full rounded-xl border border-dc-border bg-dc-bg pr-4 pl-10 text-sm text-white placeholder:text-dc-text-subtle focus:border-dc-cyan/60 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="login-password"
                    className="font-mono text-[11px] font-medium tracking-wider text-dc-text-muted uppercase"
                  >
                    Password
                  </label>
                  <a
                    href="https://webstore.deepcytes.io/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-[11px] font-medium text-dc-cyan-bright hover:underline"
                  >
                    Forgot?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-dc-text-subtle" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      setSubmittedNote(false)
                    }}
                    placeholder="••••••••"
                    className="h-11 w-full rounded-xl border border-dc-border bg-dc-bg pr-10 pl-10 text-sm text-white placeholder:text-dc-text-subtle focus:border-dc-cyan/60 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-dc-text-subtle hover:text-white"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {submittedNote && (
                <div className="rounded-xl border border-dc-cyan/35 bg-dc-cyan/10 p-3 text-xs leading-relaxed text-dc-text">
                  Prototype preview: Live account authentication and subscription management run on{' '}
                  <a
                    href="https://webstore.deepcytes.io/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-dc-cyan-bright underline"
                  >
                    webstore.deepcytes.io
                  </a>
                  .
                </div>
              )}

              <Button type="submit" variant="primary" size="lg" className="w-full">
                Sign In
              </Button>
            </form>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-dc-border" />
              <span className="font-mono text-[10px] tracking-widest text-dc-text-subtle uppercase">
                OR
              </span>
              <div className="h-px flex-1 bg-dc-border" />
            </div>

            <a
              href="https://webstore.deepcytes.io/"
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-dc-border-bright bg-dc-surface text-sm font-medium text-white transition-colors hover:border-dc-cyan/50 hover:text-dc-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
            >
              <span>Continue on DeepCytes Webstore</span>
              <ExternalLink className="h-3.5 w-3.5 text-dc-cyan-bright" />
            </a>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
