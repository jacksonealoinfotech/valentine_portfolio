import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/utils/cn'
import styles from './CtaLink.module.css'

export interface CtaLinkProps {
  to: string
  children: ReactNode
  className?: string
}

/** Primary call-to-action: a lime, slightly embossed pill that presses down on click. */
export function CtaLink({ to, children, className }: CtaLinkProps) {
  return (
    <Link to={to} className={cn(styles.cta, className)}>
      <span className={styles.label}>{children}</span>
    </Link>
  )
}
