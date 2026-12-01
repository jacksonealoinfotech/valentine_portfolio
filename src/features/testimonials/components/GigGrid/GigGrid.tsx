import { m } from 'motion/react'
import { useReveal } from '@/hooks/useReveal'
import { stagger } from '@/utils/motion'
import type { GigFeedback } from '../../types'
import { GigCard } from '../GigCard'
import styles from './GigGrid.module.css'

export function GigGrid({ gigs }: { gigs: readonly GigFeedback[] }) {
  const { ref, revealed } = useReveal<HTMLUListElement>(0.1)

  return (
    <m.ul
      ref={ref}
      className={styles.grid}
      aria-label="Freelance gig feedback"
      initial="hidden"
      animate={revealed ? 'visible' : 'hidden'}
      variants={stagger(0.1)}
    >
      {gigs.map((gig) => (
        <GigCard key={gig.id} gig={gig} revealed={revealed} />
      ))}
    </m.ul>
  )
}
