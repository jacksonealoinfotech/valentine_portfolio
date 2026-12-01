import type { CSSProperties } from 'react'
import { NextCard } from '@/components/common'
import { getNextProject } from '../../../data/projects'
import type { CaseStudy } from '../../../caseStudyTypes'
import { CaseSection } from '../CaseSection'
import styles from './sections.module.css'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export interface ConclusionViewProps {
  slug: string
  conclusion: CaseStudy['conclusion']
}

/** Closing thoughts, then a large "Up next" card that carries the reader to the next project. */
export function ConclusionView({ slug, conclusion }: ConclusionViewProps) {
  const next = getNextProject(slug)

  return (
    <CaseSection id="conclusion" title="Conclusion">
      <p className={styles.conclusionText} data-reveal="fade" style={delay(200)}>
        {conclusion.text}
      </p>
      <div className={styles.nextWrap} data-reveal="up" style={delay(450)}>
        <NextCard
          to={conclusion.cta.to}
          title={next?.title ?? conclusion.cta.label}
          meta={next?.tags.slice(0, 3).join(' · ')}
          actionLabel={conclusion.cta.label}
        />
      </div>
    </CaseSection>
  )
}
