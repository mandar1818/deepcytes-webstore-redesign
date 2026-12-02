import { useState } from 'react'
import { GuardientBottomCta } from '../components/guardient/GuardientBottomCta'
import { GuardientFeatures } from '../components/guardient/GuardientFeatures'
import { GuardientHero } from '../components/guardient/GuardientHero'
import { GuardientOverviewAndSpecs } from '../components/guardient/GuardientOverviewAndSpecs'
import { GuardientReviews } from '../components/guardient/GuardientReviews'
import { GuardientSafetyAndLegal } from '../components/guardient/GuardientSafetyAndLegal'
import { ScreenshotGallery } from '../components/guardient/ScreenshotGallery'

/**
 * Redesigned Guardient Product Details Page (/guardient).
 */
export function GuardientPage() {
  const [apkModalOpen, setApkModalOpen] = useState(false)

  return (
    <>
      <GuardientHero apkModalOpen={apkModalOpen} setApkModalOpen={setApkModalOpen} />
      <ScreenshotGallery />
      <GuardientOverviewAndSpecs />
      <GuardientFeatures />
      <GuardientSafetyAndLegal />
      <GuardientReviews />
      <GuardientBottomCta onOpenApkModal={() => setApkModalOpen(true)} />
    </>
  )
}
