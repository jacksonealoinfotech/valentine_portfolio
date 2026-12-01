import type { CSSProperties } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { ArrowUpLeftIcon } from '@/components/ui'
import { cn } from '@/utils/cn'
import styles from './BackLink.module.css'

export interface BackLinkProps {
  to: string
  label: string
  className?: string
  /** Reveal delay in ms (used with motion.css `pop`). */
  delay?: number
  /** `arrow` = the big cream ↖ arrow · `pill` = compact glass pill with visible text. */
  variant?: 'arrow' | 'pill'
  /** Visible text for the `pill` variant (defaults to `label`). */
  text?: string
}

/** Steps back up a level — either the big cream ↖ arrow or a compact glass pill. */
export function BackLink({ to, label, className, delay = 400, variant = 'arrow', text }: BackLinkProps) {
  if (variant === 'pill') {
    return (
      <Link to={to} aria-label={label} className={cn(styles.pill, className)}>
        <span className={styles.pillIcon} aria-hidden="true">
          <ArrowLeft size={14} strokeWidth={2} />
        </span>
        <span>{text ?? label}</span>
      </Link>
    )
  }

  return (
    <Link
      to={to}
      aria-label={label}
      className={cn(styles.back, className)}
      data-reveal="pop"
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      <ArrowUpLeftIcon size="100%" strokeWidth={3.2} />
    </Link>
  )
}
