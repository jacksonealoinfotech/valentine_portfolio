import type { CSSProperties } from 'react'
import { QuoteCard } from '@/components/common'
import { SpotlightCard } from '@/components/ui'
import type { TestimonialsSection } from '../../../caseStudyTypes'
import { CaseSection } from '../CaseSection'
import { MediaGroupView } from '../MediaGroupView'
import styles from './sections.module.css'

export function TestimonialsView({ section }: { section: TestimonialsSection }) {
  return (
    <CaseSection id={section.id} title={section.title}>
      <div className={styles.quotes}>
        {section.quotes.map((item, index) => (
          <div
            key={item.author}
            className={styles.quoteCell}
            data-reveal="up"
            style={{ '--d': `${200 + index * 160}ms` } as CSSProperties}
          >
            <SpotlightCard surface="flat" className={styles.quote}>
              <QuoteCard text={item.quote} author={{ name: item.author }} />
            </SpotlightCard>
          </div>
        ))}
      </div>
      {section.media && <MediaGroupView group={section.media} delay={550} className={styles.quoteMedia} />}
    </CaseSection>
  )
}
