import { CheckCircle2, Info, Sparkles } from 'lucide-react'
import { GUARDIENT_OVERVIEW } from '../../data/guardientData'
import { Card, Container } from '../ui'

/**
 * Readable overview, Built-for-Privacy checklist, What's New, and App Info metadata.
 */
export function GuardientOverviewAndSpecs() {
  return (
    <section className="border-b border-dc-border/70 py-14 sm:py-16">
      <Container className="grid gap-6 lg:grid-cols-12">
        {/* Left: About & Built for Privacy */}
        <Card variant="default" className="space-y-6 lg:col-span-7">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-dc-cyan-bright uppercase">
              OVERVIEW
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white">About this app</h2>
          </div>

          <p className="text-base font-semibold text-white">{GUARDIENT_OVERVIEW.hook}</p>

          <div className="space-y-3 text-sm leading-relaxed text-dc-text-muted sm:text-base">
            {GUARDIENT_OVERVIEW.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <p className="text-sm font-semibold text-dc-cyan-bright">
            {GUARDIENT_OVERVIEW.punchline}
          </p>

          <div className="rounded-xl border border-dc-border bg-dc-bg/70 p-5">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-white uppercase">
              Built for Privacy
            </h3>
            <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
              {GUARDIENT_OVERVIEW.builtForPrivacy.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-dc-text">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        {/* Right: What's new & App Info */}
        <div className="space-y-6 lg:col-span-5">
          <Card variant="elevated" className="space-y-4">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-dc-cyan-bright" />
              <h2 className="text-lg font-bold text-white">What&apos;s new</h2>
            </div>
            <p className="text-sm leading-relaxed text-dc-text-muted">
              {GUARDIENT_OVERVIEW.whatsNew}
            </p>
          </Card>

          <Card variant="default" className="space-y-4">
            <div className="flex items-center gap-2.5">
              <Info className="h-4 w-4 text-dc-cyan-bright" />
              <h2 className="text-lg font-bold text-white">App info</h2>
            </div>

            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {GUARDIENT_OVERVIEW.appInfo.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-dc-border bg-dc-bg/60 p-3.5"
                >
                  <dt className="font-mono text-[10px] tracking-wider text-dc-text-subtle uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-white">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </Container>
    </section>
  )
}
