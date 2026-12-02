import { MotionConfig } from 'framer-motion'
import { Layout } from './components/layout/Layout'
import { StoreProvider } from './context/StoreContext'
import { useStore } from './context/useStore'
import { GuardientPage } from './pages/GuardientPage'
import { HomePage } from './pages/HomePage'
import { ProductsPage } from './pages/ProductsPage'
import { WhySanctumPage } from './pages/WhySanctumPage'

function PageRenderer() {
  const { currentPath } = useStore()
  if (currentPath === '/products') return <ProductsPage />
  if (currentPath === '/guardient') return <GuardientPage />
  if (currentPath === '/why-sanctum') return <WhySanctumPage />
  return <HomePage />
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
