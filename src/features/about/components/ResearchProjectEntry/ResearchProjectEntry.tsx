import type { CSSProperties } from 'react'
import { TimelineEntry } from '@/components/common'
import { SparkleIcon, SpotlightCard } from '@/components/ui'
import type { ResearchProject } from '../../types'
import styles from './ResearchProjectEntry.module.css'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function ResearchProjectEntry({ project }: { project: ResearchProject }) {
  return (
    <TimelineEntry
      accent="sage"
      titleTone="accent"
      title={<span className={styles.name}>{project.name}</span>}
      aside={
        <span className={styles.badge}>
          <SparkleIcon size={13} />
          {project.badge}
        </span>
      }
    >
      <div data-reveal="up" style={delay(260)}>
        <SpotlightCard surface="flat" className={styles.card}>
          <p className={styles.description}>{project.description}</p>
          <p className={styles.activities}>{project.activities}</p>
          <ul className={styles.tags}>
            {project.tags.map((tag, index) => (
              <li key={tag} className={styles.tag} data-reveal="pop" style={delay(500 + index * 80)}>
                {tag}
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </div>
    </TimelineEntry>
  )
}
