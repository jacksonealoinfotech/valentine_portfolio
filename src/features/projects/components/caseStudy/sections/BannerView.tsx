import type { BannerSection } from '../../../caseStudyTypes'
import { CaseSection } from '../CaseSection'
import { MediaGroupView } from '../MediaGroupView'

export function BannerView({ section }: { section: BannerSection }) {
  return (
    <CaseSection id={section.id} title={section.title}>
      <MediaGroupView group={section.media} delay={150} />
    </CaseSection>
  )
}
