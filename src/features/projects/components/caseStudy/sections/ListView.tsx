import type { CSSProperties } from 'react'
import { cn } from '@/utils/cn'
import type { ListSection } from '../../../caseStudyTypes'
import { CaseSection } from '../CaseSection'
import { IconList } from '../IconList'
import { MediaGroupView } from '../MediaGroupView'
import styles from './sections.module.css'

export function ListView({ section }: { section: ListSection }) {
  const { media, mediaSide = 'right', mediaWidth = 0.45 } = section
  const list = <IconList items={section.items} icon={section.icon} columns={section.columns} />

  if (!media) {
    return (
      <CaseSection id={section.id} title={section.title}>
        {list}
      </CaseSection>
    )
  }

  return (
    <CaseSection id={section.id} title={section.title}>
      <div
        className={cn(styles.split, mediaSide === 'left' && styles.mediaLeft)}
        style={{ '--media': mediaWidth } as CSSProperties}
      >
        <div className={styles.listCol}>{list}</div>
        <div className={styles.media}>
          <MediaGroupView group={media} />
        </div>
      </div>
    </CaseSection>
  )
}
