import { m } from 'motion/react'
import { AnimatedStat, StarRating } from '@/components/ui'
import { pop, stagger } from '@/utils/motion'
import type { TestimonialsContent } from '../../types'
import { summarize } from '../../utils'
import styles from './TrustStrip.module.css'

/** Glass strip of headline numbers derived from the testimonials data. */
export function TrustStrip({ content, active }: { content: TestimonialsContent; active: boolean }) {
  const { average, reviews, sources } = summarize(content)

  return (
    <m.dl className={styles.strip} variants={stagger(0.1, 0.2)}>
      <m.div className={styles.item} variants={pop}>
        <dt className={styles.label}>Average rating</dt>
        <dd className={styles.value}>
          <AnimatedStat value={average} active={active} className={styles.number} />
          <span className={active ? 'is-revealed' : undefined}>
            <StarRating value={Math.round(Number(average))} size="sm" delay={500} />
          </span>
        </dd>
      </m.div>
      <span className={styles.divider} aria-hidden="true" />
      <m.div className={styles.item} variants={pop}>
        <dt className={styles.label}>Written reviews</dt>
        <dd className={styles.value}>
          <AnimatedStat value={String(reviews)} active={active} className={styles.number} />
        </dd>
      </m.div>
      <span className={styles.divider} aria-hidden="true" />
      <m.div className={styles.item} variants={pop}>
        <dt className={styles.label}>Clients &amp; collaborators</dt>
        <dd className={styles.value}>
          <AnimatedStat value={String(sources)} active={active} className={styles.number} />
        </dd>
      </m.div>
    </m.dl>
  )
}
