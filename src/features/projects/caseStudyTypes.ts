import type { ProjectMedia } from './types'

/** Icon used as the bullet for a list section. */
export type ListIcon = 'check' | 'bolt' | 'alert' | 'cash'

export interface MediaGroup {
  items: ProjectMedia[]
  /** Aspect ratio of the whole group, e.g. "16 / 9". */
  ratio: string
  /** Relative column widths when there are several items, e.g. [5, 1]. */
  spans?: number[]
  /**
   * Show the items as a swipeable carousel (one at a time) instead of side by side,
   * advancing automatically every `autoplay` milliseconds.
   */
  autoplay?: number
  /**
   * Carousel only. `contain` shows each image whole (over a blurred copy of itself)
   * instead of cropping it to the frame. Default `cover`.
   */
  fit?: 'cover' | 'contain'
}

interface SectionBase {
  /** Used for the anchor id and the side progress nav. */
  id: string
  title: string
}

export interface DiscoverySection extends SectionBase {
  kind: 'discovery'
  cardTitle: string
  items: string[]
  media: MediaGroup
}

export interface ListSection extends SectionBase {
  kind: 'list'
  icon: ListIcon
  items: string[]
  /** Split the list into two columns. */
  columns?: 1 | 2
  media?: MediaGroup
  mediaSide?: 'left' | 'right'
  /** Share of the row the media takes (0–1). Default 0.45. */
  mediaWidth?: number
}

export interface CompareSection extends SectionBase {
  kind: 'compare'
  before?: ProjectMedia
  after?: ProjectMedia
  rows: { before: string; after: string }[]
}

export interface BannerSection extends SectionBase {
  kind: 'banner'
  media: MediaGroup
}

export interface ScreensSection extends SectionBase {
  kind: 'screens'
  screens: ProjectMedia[]
}

/** A looping strip of posters, several visible at once, that slides along on its own. */
export interface GallerySection extends SectionBase {
  kind: 'gallery'
  items: ProjectMedia[]
  /** Aspect ratio of each card, e.g. "4 / 5". */
  ratio: string
  /** Milliseconds between moves. Default 3000. */
  autoplay?: number
}

export interface MetricSection extends SectionBase {
  kind: 'metric'
  chartTitle: string
  before: number
  after: number
  headline: string
  text: string
}

export interface TestimonialsSection extends SectionBase {
  kind: 'testimonials'
  quotes: { quote: string; author: string }[]
  media?: MediaGroup
}

export type CaseStudySection =
  | DiscoverySection
  | ListSection
  | CompareSection
  | BannerSection
  | ScreensSection
  | GallerySection
  | MetricSection
  | TestimonialsSection

export interface CaseStudy {
  slug: string
  eyebrow: string
  /** Each entry is one line of the hero title; `accent` lines render in lime. */
  titleLines: { text: string; accent?: boolean }[]
  titleSize: 'xl' | 'lg'
  hero: ProjectMedia & { style: 'framed' | 'bracket' }
  meta: { label: string; items: string[]; dashed?: boolean; columns?: 1 | 2 }[]
  problem: string[]
  solution: string[]
  sections: CaseStudySection[]
  conclusion: { text: string; cta: { label: string; to: string } }
}
