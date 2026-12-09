import { CheckCircle2 } from 'lucide-react'
import { GUARDIENT_OVERVIEW } from '../../data/guardientData'
import { Container } from '../ui'

/**
 * Open editorial overview paired with a clean hairline-divided App Info specification list.
 */
export function GuardientOverviewAndSpecs() {
  return (
    <section className="border-b border-dc-border/70 py-16 sm:py-20">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: About & Built for Privacy */}
        <div className="space-y-6 lg:col-span-7">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-dc-cyan-bright uppercase">
              OVERVIEW
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">About this app</h2>
          </div>

          <p className="text-base font-semibold text-white sm:text-lg">
            {GUARDIENT_OVERVIEW.hook}
          </p>

          <div className="space-y-4 text-sm leading-relaxed text-dc-text-muted sm:text-base">
            {GUARDIENT_OVERVIEW.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <p className="text-sm font-semibold text-dc-cyan-bright sm:text-base">
            {GUARDIENT_OVERVIEW.punchline}
          </p>

          <div className="border-t border-dc-border pt-6">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-white uppercase">
              Built for Privacy
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {GUARDIENT_OVERVIEW.builtForPrivacy.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-dc-text">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: App Info & What's New (clean definition table) */}
        <div className="space-y-8 lg:col-span-5">
          <div>
            <h2 className="text-lg font-bold text-white">App info</h2>
            <dl className="mt-4 divide-y divide-dc-border border-y border-dc-border">
              {GUARDIENT_OVERVIEW.appInfo.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-4 py-3.5 text-sm"
                >
                  <dt className="text-dc-text-muted">{item.label}</dt>
                  <dd className="font-medium text-white">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="border-l-2 border-dc-cyan/40 pl-5">
            <h2 className="text-base font-bold text-white">What&apos;s new</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-dc-text-muted">
              {GUARDIENT_OVERVIEW.whatsNew}
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
