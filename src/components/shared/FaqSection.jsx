import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, Minus, Plus } from 'lucide-react'
import { FAQ_ITEMS } from '../../data/faqData'
import { Container } from '../ui'

/**
 * Clean hairline-divided FAQ accordion inspired by Proton VPN and Mullvad.
 */
export function FaqSection() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id)

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="faq" className="border-t border-dc-border/70 py-20 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium tracking-[0.18em] text-dc-cyan-bright uppercase">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-dc-text-muted sm:text-base">
              Clear answers on how Sanctum Suite works, what Guardient analyzes on your device, and where to reach our team.
            </p>
            <a
              href="mailto:mobileapp@dcip.uk"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-dc-cyan-bright transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright"
            >
              <Mail className="h-4 w-4" />
              <span>mobileapp@dcip.uk</span>
            </a>
          </div>

          {/* Right Open Accordion List */}
          <div className="divide-y divide-dc-border border-y border-dc-border lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id
              const panelId = `faq-panel-${item.id}`
              const buttonId = `faq-button-${item.id}`

              return (
                <div key={item.id}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dc-cyan-bright sm:py-6"
                  >
                    <span className="text-base font-semibold text-white transition-colors group-hover:text-dc-cyan-bright sm:text-lg">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-dc-border text-dc-text-muted transition-colors group-hover:border-dc-cyan/50 group-hover:text-dc-cyan-bright"
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 text-sm leading-relaxed text-dc-text-muted sm:text-base">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}
