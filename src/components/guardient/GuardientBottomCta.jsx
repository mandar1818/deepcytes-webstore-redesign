import { Download, ExternalLink } from 'lucide-react'
import { GUARDIENT_HERO } from '../../data/guardientData'
import { Button, Container } from '../ui'

/**
 * Open bottom free-download CTA band matching the Guardient hero actions.
 */
export function GuardientBottomCta({ onOpenApkModal }) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-dc-cyan-bright uppercase">
              DOWNLOAD FREE APP
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
              Get Guardient
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-dc-text-muted sm:text-base">
              Guardient is fully free. Download the installation package below to secure your device now.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Button size="lg" variant="primary" onClick={onOpenApkModal}>
              <Download className="h-4 w-4" />
              <span>Download for Android (APK)</span>
            </Button>

            <a
              href={GUARDIENT_HERO.googlePlayUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 text-sm font-medium text-white transition-colors hover:border-dc-cyan/50 hover:text-dc-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright sm:text-base"
            >
              <span>Get it on Google Play</span>
              <ExternalLink className="h-4 w-4 text-dc-cyan-bright" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
