import { Download, ExternalLink, ShieldCheck } from 'lucide-react'
import { GUARDIENT_HERO } from '../../data/guardientData'
import { Badge, Button, Card, Container } from '../ui'

/**
 * Bottom free-download CTA card matching the Guardient hero actions.
 */
export function GuardientBottomCta({ onOpenApkModal }) {
  return (
    <section className="py-14 sm:py-16">
      <Container>
        <Card
          variant="accent"
          className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center"
        >
          <div className="max-w-xl">
            <Badge icon={ShieldCheck} className="mb-3">
              DOWNLOAD FREE APP
            </Badge>
            <h2 className="text-2xl font-extrabold tracking-tight text-white uppercase sm:text-3xl">
              Get Guardient
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-dc-text-muted sm:text-base">
              Guardient is fully free. Download the installation package below to secure your device now.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg" variant="primary" onClick={onOpenApkModal}>
              <Download className="h-4 w-4" />
              <span>Download for Android (APK)</span>
            </Button>

            <a
              href={GUARDIENT_HERO.googlePlayUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-dc-border-bright bg-dc-surface-elevated px-6 text-base font-medium text-white transition-colors hover:border-dc-cyan/50 hover:text-dc-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright"
            >
              <span>Get it on Google Play</span>
              <ExternalLink className="h-4 w-4 text-dc-cyan-bright" />
            </a>
          </div>
        </Card>
      </Container>
    </section>
  )
}
