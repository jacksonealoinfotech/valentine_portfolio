import type { CSSProperties } from 'react'
import { ArrowRightIcon, Media } from '@/components/ui'
import { cn } from '@/utils/cn'
import type { CompareSection } from '../../../caseStudyTypes'
import { CaseSection } from '../CaseSection'
import styles from './sections.module.css'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function CompareView({ section }: { section: CompareSection }) {
  const { before, after } = section
  const offset = before && after ? 1 : 0

  return (
    <CaseSection id={section.id} title={section.title}>
      <div className={styles.compare}>
        {before && after && (
          <div className={styles.compareRow}>
            <div className={styles.compareMedia} data-reveal="wipe-up" style={delay(200)}>
              <Media src={before.src} alt={before.alt} tone={before.tone} />
            </div>
            <span className={styles.arrow} data-reveal="fade" style={delay(500)} aria-hidden="true">
              <ArrowRightIcon size="100%" />
            </span>
            <div className={styles.compareMedia} data-reveal="wipe-up" style={delay(650)}>
              <Media src={after.src} alt={after.alt} tone={after.tone} />
            </div>
          </div>
        )}

        {section.rows.map((row, index) => {
          const base = 250 + (index + offset) * 130
          return (
            <div key={row.before} className={styles.compareRow}>
              <div className={styles.state} data-reveal="left" style={delay(base)}>
                <p className={styles.stateLabel}>Before</p>
                <p className={styles.stateValue}>{row.before}</p>
              </div>
              <span className={styles.arrow} data-reveal="fade" style={delay(base + 150)} aria-hidden="true">
                <ArrowRightIcon size="100%" />
              </span>
              <div className={cn(styles.state, styles.after)} data-reveal="right" style={delay(base + 260)}>
                <p className={styles.stateLabel}>After</p>
                <p className={styles.stateValue}>{row.after}</p>
              </div>
            </div>
          )
        })}
      </div>
    </CaseSection>
  )
}
