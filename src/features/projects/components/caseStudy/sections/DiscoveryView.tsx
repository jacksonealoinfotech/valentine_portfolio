import type { DiscoverySection } from '../../../caseStudyTypes'
import { CaseSection } from '../CaseSection'
import { IconList } from '../IconList'
import { MediaGroupView } from '../MediaGroupView'
import styles from './sections.module.css'

export function DiscoveryView({ section }: { section: DiscoverySection }) {
  return (
    <CaseSection id={section.id} title={section.title}>
      <div className={styles.discovery}>
        <div className={styles.card} data-reveal="left">
          <h3 className={styles.cardTitle}>{section.cardTitle}</h3>
          <IconList items={section.items} icon="check" size="sm" delay={300} />
        </div>
        <MediaGroupView group={section.media} delay={200} />
      </div>
    </CaseSection>
  )
}
