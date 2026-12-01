import type { CSSProperties } from 'react'
import { useCountUp } from '@/hooks/useCountUp'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'
import styles from './ConversionChart.module.css'

export interface ConversionChartProps {
  title: string
  /** Percentages 0–60 */
  before: number
  after: number
}

const SCALE_MAX = 60
const TICKS = [60, 40, 20, 0]

/** Before/after bar chart built in code: bars grow, numbers count up and an arrow draws between them. */
export function ConversionChart({ title, before, after }: ConversionChartProps) {
  const { ref, revealed } = useReveal<HTMLDivElement>(0.4)
  const beforeValue = useCountUp(before, revealed, 1300)
  const afterValue = useCountUp(after, revealed, 1700)

  return (
    <figure ref={ref} className={cn(styles.card, revealed && styles.active)}>
      <figcaption className={styles.title}>
        <span className={styles.spark} aria-hidden="true">✦</span>
        <span className={styles.titleLine} aria-hidden="true" />
        <span>{title}</span>
        <span className={styles.titleLine} aria-hidden="true" />
        <span className={styles.spark} aria-hidden="true">✦</span>
      </figcaption>

      {/* Drawn with HTML/CSS, so it is exposed to assistive tech as a single image with a text summary. */}
      {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role */}
      <div className={styles.plot} role="img" aria-label={`${title}: ${before}% before, ${after}% after`}>
        <div className={styles.axis} aria-hidden="true">
          {TICKS.map((tick) => (
            <span key={tick} className={styles.tick} style={{ '--y': tick / SCALE_MAX } as CSSProperties}>
              <span className={styles.tickLabel}>{tick}%</span>
            </span>
          ))}
        </div>

        <div className={styles.bars} aria-hidden="true">
          <div className={styles.barCol} style={{ '--h': before / SCALE_MAX } as CSSProperties}>
            <span className={cn(styles.value, styles.beforeValue)}>
              {beforeValue}
              <small>%</small>
            </span>
            <span className={cn(styles.bar, styles.beforeBar)} />
            <span className={styles.barLabel}>Before</span>
          </div>

          <svg className={styles.arrow} viewBox="0 0 100 100" aria-hidden="true">
            <path className={styles.arrowPath} d="M4 86 C 34 80, 62 52, 90 16" pathLength={1} />
            <path className={styles.arrowHead} d="M77 17 L91 14 L93 28" pathLength={1} />
          </svg>

          <div className={styles.barCol} style={{ '--h': after / SCALE_MAX } as CSSProperties}>
            <span className={cn(styles.value, styles.afterValue)}>
              {afterValue}
              <small>%</small>
            </span>
            <span className={cn(styles.bar, styles.afterBar)} />
            <span className={styles.barLabel}>After</span>
          </div>
        </div>
      </div>
    </figure>
  )
}
