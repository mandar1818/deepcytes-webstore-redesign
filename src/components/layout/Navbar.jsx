import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, LogIn, Menu, ShoppingBag } from 'lucide-react'
import { CURRENCIES } from '../../data/sanctumData'
import { useStore } from '../../context/useStore'
import { cn } from '../../utils/cn'
import { Button, Container, SanctumMark } from '../ui'

/**
 * Shared responsive Navbar preserving the exact DeepCytes navigation structure:
 * Left: Sanctum Suite logo + brand
 * Centre: Ecosystem, Why Sanctum, For You
 * Right: Currency (INR/USD/GBP), Cart, Login, Our Products ->
 */
export function Navbar({ onOpenMobileMenu, onOpenLogin }) {
  const { currentPath, navigate, currency, setCurrency, totalCount, setIsCartOpen } = useStore()
  const [currencyOpen, setCurrencyOpen] = useState(false)
  const [activeHomeSection, setActiveHomeSection] = useState('ecosystem')
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCurrencyOpen(false)
      }
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') setCurrencyOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [])

  useEffect(() => {
    if (currentPath !== '/') return
    const handleScroll = () => {
      const ecosystemEl = document.getElementById('ecosystem')
      if (!ecosystemEl) {
        setActiveHomeSection('ecosystem')
        return
      }
      const rect = ecosystemEl.getBoundingClientRect()
      setActiveHomeSection(rect.top <= 240 ? 'for-you' : 'ecosystem')
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [currentPath])

  const navItems = [
    {
      label: 'Ecosystem',
      isActive: currentPath === '/' && activeHomeSection === 'ecosystem',
      onClick: () => {
        setActiveHomeSection('ecosystem')
        navigate('/')
      },
    },
    {
      label: 'Why Sanctum',
      isActive: currentPath === '/why-sanctum',
      onClick: () => navigate('/why-sanctum'),
    },
    {
      label: 'For You',
      isActive: currentPath === '/' && activeHomeSection === 'for-you',
      onClick: () => {
        setActiveHomeSection('for-you')
        navigate('/', 'ecosystem')
      },
    },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#04060a]/88 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-[72px]">
        {/* Left: Sanctum Suite Brand */}
        <button
          type="button"
          onClick={() => {
            setActiveHomeSection('ecosystem')
            navigate('/')
          }}
          className="group flex shrink-0 cursor-pointer items-center gap-2.5 rounded-lg py-1 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright"
        >
          <SanctumMark className="h-7 w-7 shrink-0 text-white transition-transform duration-200 group-hover:scale-105" />
          <span className="whitespace-nowrap text-sm font-bold tracking-[0.16em] text-white uppercase">
            SANCTUM SUITE
          </span>
        </button>

        {/* Centre: Main Navigation (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-dc-surface/75 p-1 lg:flex"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              aria-current={item.isActive ? 'page' : undefined}
              className={cn(
                'relative cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright',
                item.isActive ? 'text-white' : 'text-dc-text-muted hover:text-white',
              )}
            >
              {item.isActive && (
                <motion.span
                  layoutId="nav-active-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute inset-0 -z-10 rounded-full border border-white/15 bg-white/[0.08]"
                />
              )}
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: Desktop Utility & CTA Controls */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {/* Currency Selector */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setCurrencyOpen((prev) => !prev)}
              aria-expanded={currencyOpen}
              aria-label="Select currency"
              className="flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-dc-border-bright bg-dc-surface-elevated/90 px-3.5 text-xs font-semibold tracking-wider text-white transition-colors hover:border-dc-cyan/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
            >
              <span>{currency}</span>
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 text-dc-text-muted transition-transform duration-150',
                  currencyOpen && 'rotate-180',
                )}
              />
            </button>

            {currencyOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-32 overflow-hidden rounded-xl border border-dc-border-bright bg-dc-surface-elevated p-1 shadow-xl shadow-black/70"
              >
                {Object.values(CURRENCIES).map((item) => {
                  const selected = currency === item.code
                  return (
                    <button
                      key={item.code}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setCurrency(item.code)
                        setCurrencyOpen(false)
                      }}
                      className={cn(
                        'flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors',
                        selected
                          ? 'bg-dc-cyan/15 text-dc-cyan-bright'
                          : 'text-dc-text-muted hover:bg-white/5 hover:text-white',
                      )}
                    >
                      <span>{item.code}</span>
                      <span className="font-mono text-[11px] opacity-80">{item.symbol}</span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Shopping Cart */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Shopping cart with ${totalCount} items`}
            className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-dc-border-bright bg-dc-surface-elevated/90 text-white transition-colors hover:border-dc-cyan/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
          >
            <ShoppingBag className="h-4 w-4" />
            {totalCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-dc-cyan px-1 font-mono text-[10px] font-bold text-slate-950">
                {totalCount}
              </span>
            )}
          </button>

          {/* Login Button */}
          <button
            type="button"
            onClick={onOpenLogin}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-dc-border-bright bg-dc-surface-elevated/90 px-4 text-xs font-semibold tracking-wide text-white transition-colors hover:border-dc-cyan/50 hover:text-dc-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
          >
            <LogIn className="h-3.5 w-3.5 text-dc-text-muted" />
            <span>Login</span>
          </button>

          {/* Prominent Our Products CTA */}
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('/products')}
            className={cn(
              'h-10 rounded-full px-4 text-xs font-semibold tracking-wide',
              currentPath === '/products' &&
                'ring-2 ring-dc-cyan-bright/50 ring-offset-2 ring-offset-dc-bg',
            )}
          >
            <span>Our Products</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        {/* Tablet / Mobile: Hamburger Menu Trigger Only */}
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-dc-border-bright bg-dc-surface-elevated text-white transition-colors hover:border-dc-cyan/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright lg:hidden"
        >
          <Menu className="h-4 w-4" />
          {totalCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-dc-cyan ring-2 ring-dc-bg"
            />
          )}
        </button>
      </Container>
    </header>
  )
}
