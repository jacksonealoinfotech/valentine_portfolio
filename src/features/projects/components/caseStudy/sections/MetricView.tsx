import type { MetricSection } from '../../../caseStudyTypes'
import { CaseSection } from '../CaseSection'
import { ConversionChart } from '../ConversionChart'
import styles from './sections.module.css'

export function MetricView({ section }: { section: MetricSection }) {
  return (
    <CaseSection id={section.id} title={section.title}>
      <div className={styles.metric}>
        <div data-reveal="up">
          <ConversionChart title={section.chartTitle} before={section.before} after={section.after} />
        </div>
        <div data-reveal="right" style={{ ['--d' as string]: '300ms' }}>
          <p className={styles.headline}>{section.headline}</p>
          <p className={styles.metricText}>{section.text}</p>
        </div>
      </div>
    </CaseSection>
  )
}
