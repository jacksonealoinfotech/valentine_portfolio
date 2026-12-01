import type { ReactNode } from 'react'
import { Avatar } from '@/components/ui'
import { cn } from '@/utils/cn'
import styles from './QuoteCard.module.css'

export interface QuotePerson {
  name: string
  /** Company / context shown under the name. */
  org?: string
}

export interface QuoteCardProps {
  text: string
  author?: QuotePerson
  /** Extra content in the card's top row (e.g. stars). */
  top?: ReactNode
  /** Fallback caption when the author has no org (e.g. the gig type). */
  context?: string
  className?: string
}

/** One testimonial: oversized accent quote mark, the words, then who said it. Uses `--accent` if set. */
export function QuoteCard({ text, author, top, context, className }: QuoteCardProps) {
  return (
    <figure className={cn(styles.card, className)}>
      <div className={styles.top}>
        <span className={styles.mark} aria-hidden="true">
          “
        </span>
        {top}
      </div>
      <blockquote className={styles.text}>{text}</blockquote>
      {author && (
        <figcaption className={styles.author}>
          <Avatar name={author.name} size="sm" />
          <span>
            <span className={styles.name}>{author.name}</span>
            {(author.org ?? context) && <span className={styles.org}>{author.org ?? context}</span>}
          </span>
        </figcaption>
      )}
    </figure>
  )
}
