import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CURRENCIES } from '../data/sanctumData'
import { StoreContext } from './useStore'

function normalizePath(pathname) {
  if (pathname === '/products') return '/products'
  if (pathname === '/guardient') return '/guardient'
  if (pathname === '/why-sanctum') return '/why-sanctum'
  return '/'
}

export function StoreProvider({ children }) {
  const [currentPath, setCurrentPath] = useState(() => normalizePath(window.location.pathname))
  const [currency, setCurrency] = useState('INR')
  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isDemoOpen, setIsDemoOpen] = useState(false)
  const [demoStep, setDemoStep] = useState(0)
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const showToast = useCallback((message) => {
    setToast({ id: Date.now(), message })
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => {
      setToast(null)
    }, 3000)
  }, [])

  const navigate = useCallback((path, sectionId = null) => {
    const normalized = normalizePath(path)
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized)
    }
    setCurrentPath(normalized)

    if (sectionId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId)
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
        }, 60)
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  const addToCart = useCallback(
    (mod) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.id === mod.id)
        if (existing) {
          if (mod.isFree) return prev
          return prev.map((item) =>
            item.id === mod.id ? { ...item, quantity: item.quantity + 1 } : item,
          )
        }
        return [...prev, { ...mod, quantity: 1 }]
      })
      showToast(`${mod.name} added to cart`)
    },
    [showToast],
  )

  const updateQuantity = useCallback((id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }, [])

  const removeFromCart = useCallback((id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const clearCart = useCallback(() => {
    setCartItems([])
  }, [])

  const totalCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  )

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + (item.prices[currency] || 0) * item.quantity,
        0,
      ),
    [cartItems, currency],
  )

  const formatAmount = useCallback(
    (amount) => {
      const { symbol } = CURRENCIES[currency] || CURRENCIES.INR
      return `${symbol}${Number(amount).toFixed(2)}`
    },
    [currency],
  )

  const openDemo = useCallback((initialStep = 0) => {
    setDemoStep(initialStep)
    setIsDemoOpen(true)
  }, [])

  const closeDemo = useCallback(() => {
    setIsDemoOpen(false)
  }, [])

  const value = useMemo(
    () => ({
      currentPath,
      navigate,
      currency,
      setCurrency,
      cartItems,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      isCartOpen,
      setIsCartOpen,
      isDemoOpen,
      demoStep,
      setDemoStep,
      openDemo,
      closeDemo,
      totalCount,
      subtotal,
      formatAmount,
      toast,
      dismissToast: () => setToast(null),
    }),
    [
      currentPath,
      navigate,
      currency,
      cartItems,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      isCartOpen,
      isDemoOpen,
      demoStep,
      openDemo,
      closeDemo,
      totalCount,
      subtotal,
      formatAmount,
      toast,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
