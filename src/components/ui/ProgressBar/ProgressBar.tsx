import type { CSSProperties } from 'react'
import { cn } from '@/utils/cn'
import { clamp } from '@/utils/math'
import styles from './ProgressBar.module.css'

export interface ProgressBarProps {
  /** 0–100 */
  value: number
  /** Accessible name, e.g. "Loading portfolio" */
  label: string
  className?: string
}

/** Pill progress bar: lime fill with a slow shimmer and a glowing leading edge. */
export function ProgressBar({ value, label, className }: ProgressBarProps) {
  const pct = clamp(value, 0, 100)

  return (
    <div className={cn(styles.track, className)} style={{ '--pct': `${pct}%` } as CSSProperties}>
      {/* Native element carries the semantics; the divs are the visual. */}
      <progress className="visually-hidden" aria-label={label} max={100} value={Math.round(pct)} />
      <div aria-hidden="true" className={styles.fill} />
      <div aria-hidden="true" className={cn(styles.head, pct >= 100 && styles.headDone)} />
    </div>
  )
}
