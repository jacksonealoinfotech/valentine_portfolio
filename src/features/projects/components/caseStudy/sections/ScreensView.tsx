import type { CSSProperties } from 'react'
import { Media } from '@/components/ui'
import type { ScreensSection } from '../../../caseStudyTypes'
import { CaseSection } from '../CaseSection'
import styles from './sections.module.css'

/** App screens in a dark strip; they rise in one by one and lift on hover. Scrolls sideways on small screens. */
export function ScreensView({ section }: { section: ScreensSection }) {
  return (
    <CaseSection id={section.id} title={section.title}>
      <ul className={styles.screens} aria-label={`${section.title} screens`}>
        {section.screens.map((screen, index) => (
          <li
            key={screen.alt}
            className={styles.screen}
            data-reveal="wipe-up"
            style={{ '--d': `${150 + index * 110}ms` } as CSSProperties}
          >
            <Media src={screen.src} alt={screen.alt} tone={screen.tone} />
          </li>
        ))}
      </ul>
    </CaseSection>
  )
}
