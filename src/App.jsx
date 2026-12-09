import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { Layout } from './components/layout/Layout'
import { StoreProvider } from './context/StoreContext'
import { useStore } from './context/useStore'
import { GuardientPage } from './pages/GuardientPage'
import { HomePage } from './pages/HomePage'
import { ProductsPage } from './pages/ProductsPage'
import { WhySanctumPage } from './pages/WhySanctumPage'

function PageRenderer() {
  const { currentPath } = useStore()
  const routeKey =
    currentPath === '/products' ||
    currentPath === '/guardient' ||
    currentPath === '/why-sanctum'
      ? currentPath
      : '/'

  let page = <HomePage />
  if (routeKey === '/products') page = <ProductsPage />
  else if (routeKey === '/guardient') page = <GuardientPage />
  else if (routeKey === '/why-sanctum') page = <WhySanctumPage />

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={routeKey}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
      >
        {page}
      </motion.div>
    </AnimatePresence>
  )
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <Layout>
          <PageRenderer />
        </Layout>
      </StoreProvider>
    </MotionConfig>
  )
}

export default App
