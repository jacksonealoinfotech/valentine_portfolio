import type { CSSProperties } from 'react'
import { cn } from '@/utils/cn'
import styles from './StarRating.module.css'

export interface StarRatingProps {
  value: number
  max?: number
  /** Show the numeric score after the stars, e.g. "5.0". */
  showValue?: boolean
  size?: 'sm' | 'md'
  className?: string
  /** Base reveal delay (ms); stars pop in one after another (motion.css `pop`). */
  delay?: number
}

const STAR = 'M12 2.8l2.75 5.9 6.45.75-4.78 4.4 1.3 6.37L12 17l-5.72 3.22 1.3-6.37L2.8 9.45l6.45-.75L12 2.8z'

/** Always draws `max` stars; unearned ones are dim outlines so a 4/5 reads as a rating, not a gap. */
export function StarRating({ value, max = 5, showValue = false, size = 'md', className, delay = 200 }: StarRatingProps) {
  return (
    <span className={cn(styles.stars, styles[size], className)}>
      <span className="visually-hidden">
        Rated {value} out of {max}
      </span>
      {Array.from({ length: max }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className={cn(styles.star, i >= value && styles.empty)}
          aria-hidden="true"
          data-reveal="pop"
          style={{ '--d': `${delay + i * 70}ms` } as CSSProperties}
        >
          <path d={STAR} />
        </svg>
      ))}
      {showValue && (
        <span className={styles.value} aria-hidden="true">
          {value.toFixed(1)}
        </span>
      )}
    </span>
  )
}
