import type { CaseStudySection } from '../../../caseStudyTypes'
import { BannerView } from './BannerView'
import { CompareView } from './CompareView'
import { DiscoveryView } from './DiscoveryView'
import { GalleryView } from './GalleryView'
import { ListView } from './ListView'
import { MetricView } from './MetricView'
import { ScreensView } from './ScreensView'
import { TestimonialsView } from './TestimonialsView'

/** Maps a section's `kind` to its view. Add a new kind here + in caseStudyTypes.ts. */
export function SectionRenderer({ section }: { section: CaseStudySection }) {
  switch (section.kind) {
    case 'discovery':
      return <DiscoveryView section={section} />
    case 'list':
      return <ListView section={section} />
    case 'compare':
      return <CompareView section={section} />
    case 'banner':
      return <BannerView section={section} />
    case 'screens':
      return <ScreensView section={section} />
    case 'gallery':
      return <GalleryView section={section} />
    case 'metric':
      return <MetricView section={section} />
    case 'testimonials':
      return <TestimonialsView section={section} />
  }
}
