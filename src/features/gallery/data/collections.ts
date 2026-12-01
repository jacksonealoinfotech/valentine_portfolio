import type { GalleryCollection } from '../types'

/**
 * Gallery collection screens (/gallery/:slug). Each slug matches a showcase panel id in gallery.ts.
 * To add artwork: import the file from `@/assets/images/gallery/` and set it as `media.src`.
 */
const MORE_DESIGNS: GalleryCollection = {
  slug: 'more-designs',
  headingStyle: 'script',
  parallax: true,
  items: [
    { media: { alt: 'Onam Aashamsakal festival poster', tone: 'leaf' }, ratio: '1 / 1', width: 0.56, align: 'start' },
    { media: { alt: 'Aryan snack pouch packaging', tone: 'cream' }, ratio: '1.53 / 1', width: 0.66, align: 'end' },
    { media: { alt: 'Restaurant menu card on a table', tone: 'cream' }, ratio: '1.25 / 1', width: 0.58, align: 'start' },
    { media: { alt: 'The Hindu newspaper layout', tone: 'mist' }, ratio: '1 / 1', width: 0.48, align: 'end' },
    { media: { alt: 'Estela perfume bottle and box', tone: 'mist' }, ratio: '1.33 / 1', width: 0.57, align: 'start' },
    { media: { alt: 'Aryan mixed nuts pouch with bowls of nuts', tone: 'dark' }, ratio: '1.41 / 1', width: 0.62, align: 'end' },
    { media: { alt: 'Golf club mark printed on a golf ball', tone: 'mist' }, ratio: '1.5 / 1', width: 0.58, align: 'start' },
    { media: { alt: 'Mysore Sandal Soap packaging', tone: 'crimson' }, ratio: '1.52 / 1', width: 0.62, align: 'end' },
    { media: { alt: 'Bingo chilli chips packet', tone: 'ember' }, ratio: '1 / 1', width: 0.53, align: 'start' },
    { media: { alt: 'Toni & Guy salon offer social post', tone: 'cream' }, ratio: '1 / 1', width: 0.53, align: 'end' },
    { media: { alt: 'Tri-fold brochure on a yellow background', tone: 'sun' }, ratio: '1.5 / 1', width: 0.58, align: 'start' },
    { media: { alt: '“Learn UI/UX Designing” post on a phone', tone: 'leaf' }, ratio: '0.9 / 1', width: 0.37, align: 'end' },
    { media: { alt: 'Fast-food burger promotional poster', tone: 'crimson' }, ratio: '0.71 / 1', width: 0.49, align: 'start' },
    { media: { alt: 'Fantasy film poster artwork', tone: 'dark' }, ratio: '0.71 / 1', width: 0.52, align: 'end' },
  ],
}

const MAGAZINE: GalleryCollection = {
  slug: 'magazine',
  headingStyle: 'sans',
  numbered: true,
  subtitle: { accent: 'Fashion', rest: 'Magazine Design' },
  description:
    'Designed an editorial-style fashion magazine inspired by Vogue, focusing on bold typography, high-fashion imagery, refined layouts, and a premium visual aesthetic.',
  items: [
    {
      media: { alt: 'Magazine spread: “Tales of her” and “Ana de Armas”', tone: 'crimson' },
      ratio: '1.34 / 1',
      caption: 'Designed a bold fashion cover with editorial typography, striking imagery, and a premium visual hierarchy.',
    },
    {
      media: { alt: 'Fashion magazine cover mockup', tone: 'crimson' },
      ratio: '1.34 / 1',
      caption: 'Introduced the magazine’s theme through minimal composition, refined typography, and strong visual storytelling.',
    },
    {
      media: { alt: '“Holding yards of elegance” feature spread', tone: 'crimson' },
      ratio: '1.34 / 1',
      caption: 'Organized supporting content with a sophisticated grid system, maintaining consistency across the magazine.',
    },
    {
      media: { alt: '“Fashion week” photography spread', tone: 'crimson' },
      ratio: '1.34 / 1',
      caption: 'Built a visually rich spread that blends fashion photography with expressive typography and creative composition.',
    },
  ],
}

const DREAM_CUPS_POSTER: GalleryCollection = {
  slug: 'dream-cups-poster',
  headingStyle: 'script',
  parallax: true,
  items: [
    { media: { alt: 'Dream Cups “Lime” poster on a tablet', tone: 'indigo' }, ratio: '1.37 / 1', width: 0.86, align: 'start' },
    { media: { alt: '“Raffaello” poster on a phone held in hand', tone: 'dark' }, ratio: '1.37 / 1', width: 0.86, align: 'end' },
    { media: { alt: '“Pasjonsfrukt” poster in sunlight', tone: 'sun' }, ratio: '3.93 / 1', span: 2 },
    { media: { alt: '“Dubai” poster on a street billboard', tone: 'mist' }, ratio: '1.37 / 1', width: 0.86, align: 'start' },
    { media: { alt: '“Mango” banner hanging on a building', tone: 'cream' }, ratio: '1.37 / 1', width: 0.86, align: 'end' },
    { media: { alt: '“Ferrero Rocher” poster on an advertising column', tone: 'dark' }, ratio: '1.37 / 1', width: 0.86, align: 'start' },
    { media: { alt: '“Jordbær” poster on a tablet', tone: 'cocoa' }, ratio: '1.37 / 1', width: 0.86, align: 'end' },
  ],
}

const COLLECTIONS: Record<string, GalleryCollection> = {
  [MORE_DESIGNS.slug]: MORE_DESIGNS,
  [MAGAZINE.slug]: MAGAZINE,
  [DREAM_CUPS_POSTER.slug]: DREAM_CUPS_POSTER,
}

export function getCollection(slug: string): GalleryCollection | undefined {
  return COLLECTIONS[slug]
}
