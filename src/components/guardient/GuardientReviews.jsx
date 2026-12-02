import { motion } from 'framer-motion'
import { Star, UserCheck } from 'lucide-react'
import { GUARDIENT_REVIEWS } from '../../data/guardientData'
import { Card, Container, SectionHeading } from '../ui'

/**
 * Ratings overview with animated distribution bars and verified user reviews.
 */
export function GuardientReviews() {
  return (
    <section className="border-b border-dc-border/70 py-14 sm:py-16">
      <Container>
        <SectionHeading
          eyebrow="COMMUNITY FEEDBACK"
          title="Ratings and"
          highlight="reviews"
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Score & Distribution */}
          <Card variant="elevated" className="flex flex-col justify-center lg:col-span-5">
            <div className="flex items-center gap-6">
              <div className="shrink-0 text-center">
                <p className="text-5xl font-extrabold tracking-tight text-white">
                  {GUARDIENT_REVIEWS.score}
                </p>
                <div className="mt-2 flex items-center justify-center gap-1">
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
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-dc-bg">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${row.percent}%` }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-dc-cyan-bright to-dc-blue"
                      />
                    </div>
                    <span className="w-8 text-right font-mono text-dc-text-subtle">
                      {row.percent}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Review Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {GUARDIENT_REVIEWS.items.map((review) => (
              <Card key={review.id} variant="default" className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-dc-border-bright bg-dc-surface-elevated text-dc-cyan-bright">
                        <UserCheck className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-semibold text-white">{review.author}</span>
                    </div>
                    <span className="font-mono text-xs text-dc-text-subtle">{review.date}</span>
                  </div>

                  <div className="mt-3 flex items-center gap-1">
                    {Array.from({ length: review.stars }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-dc-cyan-bright text-dc-cyan-bright"
                      />
                    ))}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-dc-text-muted">
                    {review.comment}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
