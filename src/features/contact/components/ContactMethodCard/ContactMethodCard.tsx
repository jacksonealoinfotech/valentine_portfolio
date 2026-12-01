import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { PillLink, SpotlightCard, type SpotlightTone } from '@/components/ui'
import { cn } from '@/utils/cn'
import { CopyButton } from '../CopyButton'
import styles from './ContactMethodCard.module.css'

export interface ContactMethodCardProps {
  Icon: LucideIcon
  label: string
  value: string
  /** Makes the value itself a link (mailto:, tel:, …). */
  href?: string
  /** Supporting line under the value. */
  meta?: ReactNode
  /** Primary action rendered as a pill. */
  action?: { label: string; href: string; icon: ReactNode }
  /** Adds a copy-to-clipboard button for this text. */
  copyValue?: string
  /** Large, lime-accented treatment for the preferred channel. */
  featured?: boolean
  tone?: SpotlightTone
  /** Extra content pinned to the bottom of the card. */
  children?: ReactNode
  className?: string
}

/** One way to reach out: icon chip, label, prominent value, and quick actions. */
export function ContactMethodCard({
  Icon,
  label,
  value,
  href,
  meta,
  action,
  copyValue,
  featured = false,
  tone = 'lime',
  children,
  className,
}: ContactMethodCardProps) {
  return (
    <SpotlightCard tone={tone} className={cn(styles.card, featured && styles.featured, className)}>
      {featured && <span className={styles.glow} aria-hidden="true" />}

      <div className={styles.head}>
        <span className={styles.chip} aria-hidden="true">
          <Icon size={18} strokeWidth={1.75} />
        </span>
        <span className={styles.label}>{label}</span>
      </div>

      <div className={styles.body}>
        {href ? (
          <a href={href} className={cn(styles.value, styles.valueLink)}>
            {value}
          </a>
        ) : (
          <p className={styles.value}>{value}</p>
        )}
        {meta && <p className={styles.meta}>{meta}</p>}
      </div>

      {children}

      {(action || copyValue) && (
        <div className={styles.actions}>
          {action && (
            <PillLink to={action.href} variant={featured ? 'solid' : 'glass'} icon={action.icon} className={styles.action}>
              {action.label}
            </PillLink>
          )}
          {copyValue && <CopyButton value={copyValue} label={label.toLowerCase()} />}
        </div>
      )}
    </SpotlightCard>
  )
}
