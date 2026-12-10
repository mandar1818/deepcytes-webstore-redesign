import { useState } from 'react'
import { Download, FileText, Lock, Scale, Share2, ShieldAlert } from 'lucide-react'
import {
  GUARDIENT_DATA_SAFETY,
  GUARDIENT_PRIVACY_POLICY,
  GUARDIENT_TERMS,
} from '../../data/guardientData'
import { cn } from '../../utils/cn'
import { Container } from '../ui'

const safetyIcons = {
  'no-share': Share2,
  'no-collect': Download,
  encrypted: Lock,
}

/**
 * Open Data Safety commitments paired with a readable Segmented Legal Transparency Reader (no collapsed accordions).
 */
export function GuardientSafetyAndLegal() {
  const [activeDoc, setActiveDoc] = useState('privacy')

  return (
    <section className="border-t border-white/[0.08] bg-[#04060a] py-16 sm:py-20">
      <Container className="space-y-16">
        {/* Open Data Safety Row */}
        <div>
          <p className="font-mono text-xs font-medium tracking-[0.18em] text-dc-cyan-bright uppercase">
            TRANSPARENCY
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Data safety
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-dc-text-muted sm:text-base">
            {GUARDIENT_DATA_SAFETY.intro}
          </p>

          <div className="mt-8 grid gap-8 border-t border-white/[0.08] pt-8 md:grid-cols-3">
            {GUARDIENT_DATA_SAFETY.items.map((item) => {
              const Icon = safetyIcons[item.id] || Lock
              return (
                <div key={item.id} className="space-y-2.5 border-l-2 border-white/10 pl-4">
                  <Icon className="h-5 w-5 text-dc-cyan-bright" />
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-dc-text-muted">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Directly Readable Segmented Legal Reader */}
        <div className="border-t border-white/[0.08] pt-10">
          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.18em] text-dc-cyan-bright uppercase">
                LEGAL &amp; COMPLIANCE
              </p>
              <h2 className="mt-1.5 text-2xl font-bold text-white">
                {activeDoc === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h2>
              <p className="mt-1 text-xs text-dc-text-muted">
                {activeDoc === 'privacy'
                  ? `${GUARDIENT_PRIVACY_POLICY.version} · ${GUARDIENT_PRIVACY_POLICY.company}`
                  : `${GUARDIENT_TERMS.version} · ${GUARDIENT_TERMS.company}`}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Legal documents"
              className="inline-flex shrink-0 self-start rounded-full border border-white/12 bg-white/[0.02] p-1 sm:self-end"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeDoc === 'privacy'}
                onClick={() => setActiveDoc('privacy')}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright',
                  activeDoc === 'privacy'
                    ? 'bg-white text-[#04060a]'
                    : 'text-dc-text-muted hover:text-white',
                )}
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Privacy Policy</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeDoc === 'terms'}
                onClick={() => setActiveDoc('terms')}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright',
                  activeDoc === 'terms'
                    ? 'bg-white text-[#04060a]'
                    : 'text-dc-text-muted hover:text-white',
                )}
              >
                <Scale className="h-3.5 w-3.5" />
                <span>Terms of Service</span>
              </button>
            </div>
          </div>

          {activeDoc === 'privacy' ? (
            <div className="mt-8 space-y-8">
              <div className="border-l-2 border-dc-cyan/60 pl-5">
                <p className="font-mono text-xs font-semibold tracking-wider text-dc-cyan-bright uppercase">
                  Summary · In Short
                </p>
                <p className="mt-2 text-sm leading-relaxed text-dc-text">
                  {GUARDIENT_PRIVACY_POLICY.inShort}
                </p>
              </div>

              <div className="grid gap-8 lg:grid-cols-2">
                {GUARDIENT_PRIVACY_POLICY.sections.map((sec) => (
                  <div
                    key={sec.number}
                    className={cn(
                      'min-w-0 border-t border-white/[0.08] pt-5',
                      sec.permissionsTable && 'lg:col-span-2',
                    )}
                  >
                    <h3 className="text-base font-bold text-white">
                      <span className="mr-2 font-mono text-sm text-dc-cyan-bright">
                        {sec.number}.
                      </span>
                      {sec.title}
                    </h3>

                    {sec.callout && (
                      <div className="mt-3 flex items-start gap-2.5 border-l-2 border-amber-400/60 bg-amber-500/5 py-2 pr-4 pl-4 text-xs leading-relaxed text-amber-100">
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
                      <>
                        {/* Mobile stacked permission list (prevents horizontal blowout on 360px-430px) */}
                        <div className="mt-5 divide-y divide-white/[0.08] border-y border-white/[0.08] sm:hidden">
                          {sec.permissionsTable.map((row) => (
                            <div key={row.permission} className="py-3">
                              <p className="font-mono text-xs font-semibold text-dc-cyan-bright">
                                {row.permission}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-dc-text-muted">
                                {row.reason}
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Tablet & Desktop full permissions ledger */}
                        <div className="mt-5 hidden overflow-x-auto border border-white/[0.1] sm:block">
                          <table className="w-full border-collapse text-left text-sm">
                            <thead>
                              <tr className="border-b border-white/[0.1] bg-white/[0.02]">
                                <th className="px-4 py-3 font-mono text-xs font-semibold tracking-wider text-white uppercase">
                                  Permission
                                </th>
                                <th className="px-4 py-3 font-mono text-xs font-semibold tracking-wider text-white uppercase">
                                  Why we ask for it
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-white/[0.08]">
                              {sec.permissionsTable.map((row) => (
                                <tr key={row.permission}>
                                  <td className="px-4 py-3 align-top font-semibold text-dc-cyan-bright">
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
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-8 space-y-8">
              <div className="border-l-2 border-dc-cyan/60 pl-5">
                <p className="font-mono text-xs font-semibold tracking-wider text-dc-cyan-bright uppercase">
                  Important Notice
                </p>
                <p className="mt-2 text-sm leading-relaxed text-dc-text">
                  {GUARDIENT_TERMS.importantNote}
                </p>
              </div>

              <div className="grid gap-8 lg:grid-cols-2">
                {GUARDIENT_TERMS.sections.map((sec) => (
                  <div key={sec.number} className="border-t border-white/[0.08] pt-5">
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

              <div className="border-t border-white/[0.08] pt-6">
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
          )}
        </div>
      </Container>
    </section>
  )
}
