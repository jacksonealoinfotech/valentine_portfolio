import { CalendarIcon } from '@/components/ui'
import styles from './PeriodBadge.module.css'

/** Small pill with a calendar icon for date ranges. "Present" ranges get a live dot. */
export function PeriodBadge({ period }: { period: string }) {
  const isCurrent = /present/i.test(period)
  return (
    <span className={styles.badge}>
      {isCurrent ? <span className={styles.live} aria-hidden="true" /> : <CalendarIcon size={14} />}
      {period}
    </span>
  )
}
