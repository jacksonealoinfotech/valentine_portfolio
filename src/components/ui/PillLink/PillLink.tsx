import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/utils/cn'
import { ArrowUpRightIcon } from '../Icon'
import styles from './PillLink.module.css'

export interface PillLinkProps {
  /** Internal route, or an absolute URL (`https:`, `mailto:`, `tel:`) which renders a plain anchor. */
  to: string
  children: ReactNode
  /** `outline` = default secondary CTA · `solid` = lime primary CTA · `glass` = frosted secondary. */
  variant?: 'outline' | 'solid' | 'glass'
  /** Replaces the trailing arrow. */
  icon?: ReactNode
  className?: string
}

const EXTERNAL = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i

/** Uppercase pill with a trailing arrow — the site's CTA. */
export function PillLink({ to, children, variant = 'outline', icon, className }: PillLinkProps) {
  const classes = cn(styles.pill, styles[variant], className)
  const content = (
    <>
      <span>{children}</span>
      <span className={styles.icon} aria-hidden="true">
        {icon ?? <ArrowUpRightIcon size={18} strokeWidth={2} />}
      </span>
    </>
  )

  if (EXTERNAL.test(to)) {
    const isWeb = /^(?:https?:)?\/\//i.test(to)
    return (
      <a href={to} className={classes} {...(isWeb && { target: '_blank', rel: 'noreferrer' })}>
        {content}
      </a>
    )
  }

  return (
    <Link to={to} className={classes}>
      {content}
    </Link>
  )
}
