import type { MediaTone } from '@/components/ui'

export interface ProjectMedia {
  /** Image URL. Leave undefined to show a placeholder until the asset is ready. */
  src?: string
  alt: string
  /** Placeholder colour, chosen to hint at the final artwork. */
  tone?: MediaTone
  /** Small label chip shown over the image, e.g. "Early Ideation Sketches". */
  caption?: string
}

export interface Project {
  slug: string
  /** `caseStudy` → /projects/:slug · `gallery` → the Graphics gallery screen. */
  detail: 'caseStudy' | 'gallery'
  title: string
  /** Timeframe line shown above the title on home cards, e.g. "2025 to Present". */
  period: string
  tags: string[]
  /** Content for the Projects (case studies) screen. */
  caseStudy: {
    /** Small uppercase line above the title, e.g. "2025 · Branding". */
    label?: string
    summary?: string
    /** One item → wide banner; several → equal tiles in a row. */
    media: ProjectMedia[]
  }
}
