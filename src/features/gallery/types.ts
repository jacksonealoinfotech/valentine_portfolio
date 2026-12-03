import type { GallerySection, ProjectMedia } from '@/features/projects'

export interface ShowcaseItem {
  /** Also the slug of the collection screen it opens (/gallery/:id). */
  id: string
  title: string
  description: string
  media: ProjectMedia
}

export interface GalleryContent {
  introLines: string[]
  tagline: { lead: string; accent: string }
  carousel: ProjectMedia[]
  /** Index of the slide shown first. */
  carouselStart: number
  showcase: ShowcaseItem[]
}

export interface CollectionItem {
  media: ProjectMedia
  /** Aspect ratio of the image, e.g. "1.5 / 1". */
  ratio: string
  /** 2 = spans both columns. */
  span?: 1 | 2
  /** Horizontal placement inside its column. */
  align?: 'start' | 'center' | 'end'
  /** Share of the column width the card takes (0–1). Default 1. */
  width?: number
  caption?: string
}

export interface GalleryCollection {
  slug: string
  /** Page heading — `script` = handwritten, `sans` = bold sans. */
  headingStyle: 'script' | 'sans'
  /** Optional handwritten sub-heading, e.g. "Fashion Magazine Design". */
  subtitle?: { accent: string; rest: string }
  description?: string
  /** Columns drift at different speeds while scrolling (for scattered layouts). */
  parallax?: boolean
  /**
   * `pairs` (default): two-column rows, items can span both columns.
   * `masonry`: two balanced full-width columns — best for mixed portrait/landscape work.
   */
  layout?: 'pairs' | 'masonry'
  /** Number the captions "01", "02"… (for sequenced work like a magazine). */
  numbered?: boolean
  items: CollectionItem[]
  /** A poster coverflow shown below the grid. */
  carousel?: GallerySection
}
