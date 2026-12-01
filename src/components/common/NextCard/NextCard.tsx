import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { SpotlightCard } from '@/components/ui'
import { cn } from '@/utils/cn'
import styles from './NextCard.module.css'

export interface NextCardProps {
  to: string
  title: string
  /** Small line under the title (tags, piece count…). */
  meta?: string
  /** Text beside the arrow, e.g. "View next project". */
  actionLabel: string
  eyebrow?: string
  className?: string
}

/** Large "Up next" card that carries the reader on to the next piece of work. */
export function NextCard({ to, title, meta, actionLabel, eyebrow = 'Up next', className }: NextCardProps) {
  return (
    <Link to={to} className={cn(styles.link, className)}>
      <SpotlightCard className={styles.card}>
        <div>
          <p className={styles.eyebrow}>
            <span className={styles.dot} aria-hidden="true" />
            {eyebrow}
          </p>
          <p className={styles.title}>{title}</p>
          {meta && <p className={styles.meta}>{meta}</p>}
        </div>
        <span className={styles.action}>
          <span className={styles.label}>{actionLabel}</span>
          <span className={styles.arrow} aria-hidden="true">
            <ArrowUpRight size={22} strokeWidth={2} />
          </span>
        </span>
      </SpotlightCard>
    </Link>
  )
}
