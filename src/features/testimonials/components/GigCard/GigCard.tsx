import { QuoteCard } from '@/components/common'
import { m } from 'motion/react'
import { SpotlightCard, StarRating } from '@/components/ui'
import { fadeUp } from '@/utils/motion'
import type { GigFeedback } from '../../types'
import styles from './GigCard.module.css'

/** Review from a smaller freelance gig: glass card with the gig type as a chip. */
export function GigCard({ gig, revealed }: { gig: GigFeedback; revealed: boolean }) {
  return (
    <m.li className={styles.cell} variants={fadeUp}>
      <SpotlightCard className={styles.card}>
        <span className={styles.chip}>{gig.title}</span>
        <QuoteCard
          text={gig.quote}
          author={gig.author}
          context={gig.title}
          top={
            <span className={revealed ? 'is-revealed' : undefined}>
              <StarRating value={gig.rating} size="sm" delay={300} />
            </span>
          }
        />
      </SpotlightCard>
    </m.li>
  )
}
