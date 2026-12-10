import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { GUARDIENT_REVIEWS } from '../../data/guardientData'
import { Container, SectionHeading } from '../ui'

/**
 * Open ratings overview with animated distribution bars and typographic user reviews.
 */
export function GuardientReviews() {
  return (
    <section className="border-b border-dc-border/70 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="COMMUNITY FEEDBACK"
          title="Ratings and"
          highlight="reviews"
        />

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Score & Distribution */}
          <div className="flex items-center gap-7 lg:col-span-5">
            <div className="shrink-0">
              <p className="text-5xl font-extrabold tracking-tight text-white">
                {GUARDIENT_REVIEWS.score}
              </p>
              <div className="mt-2 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-dc-cyan-bright text-dc-cyan-bright"
                  />
                ))}
              </div>
              <p className="mt-1.5 font-mono text-xs text-dc-text-muted">
                {GUARDIENT_REVIEWS.totalRatingsText}
              </p>
            </div>

            <div className="flex-1 space-y-2.5">
              {GUARDIENT_REVIEWS.breakdown.map((row) => (
                <div key={row.stars} className="flex items-center gap-3 text-xs">
                  <span className="w-3 font-mono text-dc-text-muted">{row.stars}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-dc-surface-elevated">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${row.percent}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="h-full rounded-full bg-dc-cyan-bright"
                    />
                  </div>
                  <span className="w-8 text-right font-mono text-dc-text-subtle">
                    {row.percent}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Editorial Quote Blocks */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            {GUARDIENT_REVIEWS.items.map((review) => (
              <blockquote
                key={review.id}
                className="flex flex-col justify-between border-l-2 border-dc-cyan/40 pl-5"
              >
                <div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: review.stars }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-dc-cyan-bright text-dc-cyan-bright"
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-dc-text sm:text-base">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                <footer className="mt-4 flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-white">{review.author}</span>
                  <span className="font-mono text-dc-text-subtle">{review.date}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
