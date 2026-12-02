import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Download, FileText, Lock, Scale, Share2, ShieldAlert } from 'lucide-react'
import {
  GUARDIENT_DATA_SAFETY,
  GUARDIENT_PRIVACY_POLICY,
  GUARDIENT_TERMS,
} from '../../data/guardientData'
import { cn } from '../../utils/cn'
import { Card, Container } from '../ui'

const safetyIcons = {
  'no-share': Share2,
  'no-collect': Download,
  encrypted: Lock,
}

/**
 * Cleanly formatted Data Safety panel alongside readable Privacy Policy and Terms accordions.
 */
export function GuardientSafetyAndLegal() {
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const [termsOpen, setTermsOpen] = useState(false)

  return (
    <section className="border-b border-dc-border/70 py-14 sm:py-16">
      <Container className="space-y-6">
        {/* Data Safety Card */}
        <Card variant="default" className="p-6 sm:p-8">
          <p className="font-mono text-xs font-medium tracking-[0.18em] text-dc-cyan-bright uppercase">
            TRANSPARENCY
          </p>
          <h2 className="mt-1 text-2xl font-bold text-white">Data safety</h2>
          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-dc-text-muted">
            {GUARDIENT_DATA_SAFETY.intro}
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {GUARDIENT_DATA_SAFETY.items.map((item) => {
              const Icon = safetyIcons[item.id] || Lock
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-dc-border bg-dc-bg/70 p-4"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-dc-cyan/30 bg-dc-cyan/10 text-dc-cyan-bright">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-dc-text-muted">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Privacy Policy Accordion */}
        <div className="overflow-hidden rounded-2xl border border-dc-border bg-dc-surface">
          <button
            type="button"
            onClick={() => setPrivacyOpen((prev) => !prev)}
            aria-expanded={privacyOpen}
            className="flex w-full cursor-pointer items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-dc-surface-elevated/50 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-dc-cyan-bright"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-dc-border-bright bg-dc-surface-elevated text-dc-cyan-bright">
                <FileText className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Privacy Policy</h2>
                <p className="mt-1 text-xs text-dc-text-muted">
                  {GUARDIENT_PRIVACY_POLICY.version} · {GUARDIENT_PRIVACY_POLICY.company}
                </p>
              </div>
            </div>
            <ChevronDown
              className={cn(
                'h-5 w-5 shrink-0 text-dc-cyan-bright transition-transform duration-200',
                privacyOpen && 'rotate-180',
              )}
            />
          </button>

          <AnimatePresence initial={false}>
            {privacyOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="space-y-6 border-t border-dc-border p-6">
                  {/* Important Summary Callout */}
                  <div className="rounded-xl border border-dc-cyan/35 bg-dc-cyan/5 p-5">
                    <p className="font-mono text-xs font-semibold tracking-wider text-dc-cyan-bright uppercase">
                      Summary · In Short
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-dc-text">
                      {GUARDIENT_PRIVACY_POLICY.inShort}
                    </p>
                  </div>

                  {/* Structured Sections */}
                  <div className="space-y-6">
                    {GUARDIENT_PRIVACY_POLICY.sections.map((sec) => (
                      <div
                        key={sec.number}
                        className="rounded-xl border border-dc-border bg-dc-bg/60 p-5"
                      >
                        <h3 className="text-base font-bold text-white">
                          <span className="mr-2 font-mono text-sm text-dc-cyan-bright">
                            {sec.number}.
                          </span>
                          {sec.title}
                        </h3>

                        {sec.callout && (
                          <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-100">
                            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                            <div>
                              <span className="font-semibold">{sec.callout.label}: </span>
                              {sec.callout.text}
                            </div>
                          </div>
                        )}

                        {sec.paragraphs?.map((p) => (
                          <p key={p} className="mt-2.5 text-sm leading-relaxed text-dc-text-muted">
                            {p}
                          </p>
                        ))}

                        {sec.bullets && (
                          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-dc-text-muted">
                            {sec.bullets.map((b) => (
                              <li key={b}>{b}</li>
                            ))}
                          </ul>
                        )}

                        {sec.footnote && (
                          <p className="mt-3 text-xs leading-relaxed text-dc-text-subtle">
                            {sec.footnote}
                          </p>
                        )}

                        {sec.permissionsTable && (
                          <div className="mt-4 overflow-x-auto rounded-xl border border-dc-border">
                            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                              <thead>
                                <tr className="border-b border-dc-border bg-dc-surface-elevated">
                                  <th className="px-4 py-3 font-mono text-xs font-semibold tracking-wider text-white uppercase">
                                    Permission
                                  </th>
                                  <th className="px-4 py-3 font-mono text-xs font-semibold tracking-wider text-white uppercase">
                                    Why we ask for it
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-dc-border">
                                {sec.permissionsTable.map((row) => (
                                  <tr key={row.permission} className="bg-dc-bg/40">
                                    <td className="px-4 py-3 align-top font-semibold whitespace-nowrap text-dc-cyan-bright">
                                      {row.permission}
                                    </td>
                                    <td className="px-4 py-3 text-dc-text-muted">
                                      {row.reason}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Terms of Service Accordion */}
        <div className="overflow-hidden rounded-2xl border border-dc-border bg-dc-surface">
          <button
            type="button"
            onClick={() => setTermsOpen((prev) => !prev)}
            aria-expanded={termsOpen}
            className="flex w-full cursor-pointer items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-dc-surface-elevated/50 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-dc-cyan-bright"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-dc-border-bright bg-dc-surface-elevated text-dc-cyan-bright">
                <Scale className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Terms of Service</h2>
                <p className="mt-1 text-xs text-dc-text-muted">
                  {GUARDIENT_TERMS.version} · {GUARDIENT_TERMS.company}
                </p>
              </div>
            </div>
            <ChevronDown
              className={cn(
                'h-5 w-5 shrink-0 text-dc-cyan-bright transition-transform duration-200',
                termsOpen && 'rotate-180',
              )}
            />
          </button>

          <AnimatePresence initial={false}>
            {termsOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="space-y-6 border-t border-dc-border p-6">
                  <div className="rounded-xl border border-dc-blue/35 bg-dc-blue/10 p-5">
                    <p className="font-mono text-xs font-semibold tracking-wider text-blue-300 uppercase">
                      Important Notice
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-dc-text">
                      {GUARDIENT_TERMS.importantNote}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {GUARDIENT_TERMS.sections.map((sec) => (
                      <div
                        key={sec.number}
                        className="rounded-xl border border-dc-border bg-dc-bg/60 p-5"
                      >
                        <h3 className="text-base font-bold text-white">
                          <span className="mr-2 font-mono text-sm text-dc-cyan-bright">
                            {sec.number}.
                          </span>
                          {sec.title}
                        </h3>
                        {sec.paragraphs?.map((p) => (
                          <p key={p} className="mt-2 text-sm leading-relaxed text-dc-text-muted">
                            {p}
                          </p>
                        ))}
                        {sec.bullets && (
                          <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-dc-text-muted">
                            {sec.bullets.map((b) => (
                              <li key={b}>{b}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-dc-border bg-dc-bg/40 p-5">
                    <p className="mb-3 font-mono text-xs font-semibold tracking-wider text-dc-text-muted uppercase">
                      Full Terms Index
                    </p>
                    <div className="grid grid-cols-1 gap-1.5 text-xs text-dc-text-subtle sm:grid-cols-2 lg:grid-cols-3">
                      {GUARDIENT_TERMS.tableOfContents.map((entry) => (
                        <span key={entry}>{entry}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  )
}
