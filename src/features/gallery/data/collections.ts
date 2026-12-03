import moreDesign1 from '@/assets/images/dreamCupPoster/trimmed/1.png'
import moreDesign2 from '@/assets/images/dreamCupPoster/trimmed/2.png'
import moreDesign3 from '@/assets/images/dreamCupPoster/trimmed/3.png'
import moreDesign4 from '@/assets/images/dreamCupPoster/trimmed/4.png'
import moreDesign5 from '@/assets/images/dreamCupPoster/trimmed/5.png'
import moreDesign6 from '@/assets/images/dreamCupPoster/trimmed/6.png'
import moreDesign7 from '@/assets/images/dreamCupPoster/trimmed/7.png'
import moreDesign8 from '@/assets/images/dreamCupPoster/trimmed/8.png'
import moreDesign9 from '@/assets/images/dreamCupPoster/trimmed/9.png'
import moreDesign10 from '@/assets/images/dreamCupPoster/trimmed/10.png'
import moreDesign11 from '@/assets/images/dreamCupPoster/trimmed/11.png'
import moreDesign12 from '@/assets/images/dreamCupPoster/trimmed/12.png'
import moreDesign13 from '@/assets/images/dreamCupPoster/trimmed/13.png'
import moreDesign14 from '@/assets/images/dreamCupPoster/trimmed/14.png'
import magazine1 from '@/assets/images/magazine/trimmed/1.png'
import magazine2 from '@/assets/images/magazine/trimmed/2.png'
import magazine3 from '@/assets/images/magazine/trimmed/3.png'
import magazine4 from '@/assets/images/magazine/trimmed/4.png'
import dreamCupsLime from '@/assets/images/graphicDesigns/trimmed/dreamcups.png'
import raffaelloPoster from '@/assets/images/moredesigns/trimmed/2.png'
import pasjonsfruktPoster from '@/assets/images/moredesigns/trimmed/3.png'
import dubaiPoster from '@/assets/images/moredesigns/trimmed/4.png'
import mangoBanner from '@/assets/images/moredesigns/trimmed/5.png'
import ferreroPoster from '@/assets/images/moredesigns/trimmed/6.png'
import jordbaerPoster from '@/assets/images/moredesigns/trimmed/7.png'
import { dreamCupsPosterDesigns } from '@/features/projects'
import type { GalleryCollection } from '../types'

/**
 * Gallery collection screens (/gallery/:slug). Each slug matches a showcase panel id in gallery.ts.
 * To add artwork: import the file from `@/assets/images/graphicDesigns/` and set it as `media.src`.
 */
const MORE_DESIGNS: GalleryCollection = {
  slug: 'more-designs',
  headingStyle: 'script',
  parallax: true,
  layout: 'masonry',
  items: [
    { media: { src: moreDesign1, alt: 'Onam Aashamsakal festival poster' }, ratio: '1 / 1' },
    { media: { src: moreDesign2, alt: 'Aryan premium dry fruits pouches' }, ratio: '1.55 / 1' },
    { media: { src: moreDesign3, alt: 'Restaurant menu card on a table' }, ratio: '1.26 / 1' },
    { media: { src: moreDesign4, alt: 'The Hindu newspaper layout' }, ratio: '1 / 1' },
    { media: { src: moreDesign5, alt: 'Estela perfume bottle and box' }, ratio: '1.34 / 1' },
    { media: { src: moreDesign6, alt: 'Aryan mixed nuts pouch with bowls of nuts' }, ratio: '1.42 / 1' },
    { media: { src: moreDesign7, alt: 'Golf club mark printed on a golf ball' }, ratio: '1.52 / 1' },
    { media: { src: moreDesign8, alt: 'Mysore Sandal Soap packaging' }, ratio: '1.54 / 1' },
    { media: { src: moreDesign9, alt: 'Bingo chilli chips packet' }, ratio: '1 / 1' },
    { media: { src: moreDesign10, alt: 'Toni & Guy salon offer social post' }, ratio: '1 / 1' },
    { media: { src: moreDesign11, alt: 'iPhone 17 fold-out brochure on a yellow background' }, ratio: '1.53 / 1' },
    { media: { src: moreDesign12, alt: '“Learn UI/UX Designing” post on a phone' }, ratio: '0.9 / 1' },
    { media: { src: moreDesign13, alt: 'Fast-food burger promotional poster' }, ratio: '0.7 / 1' },
    { media: { src: moreDesign14, alt: 'Fantasy film poster artwork' }, ratio: '0.7 / 1' },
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
      media: { src: magazine1, alt: 'Magazine spread: “Tales of her” and “Ana de Armas”' },
      ratio: '1.34 / 1',
      caption: 'Designed a bold fashion cover with editorial typography, striking imagery, and a premium visual hierarchy.',
    },
    {
      media: { src: magazine2, alt: 'Vogue-style fashion magazine cover mockup' },
      ratio: '1.34 / 1',
      caption: 'Introduced the magazine’s theme through minimal composition, refined typography, and strong visual storytelling.',
    },
    {
      media: { src: magazine3, alt: '“Holding yards of elegance” feature spread' },
      ratio: '1.34 / 1',
      caption: 'Organized supporting content with a sophisticated grid system, maintaining consistency across the magazine.',
    },
    {
      media: { src: magazine4, alt: '“Fashion week” photography spread' },
      ratio: '1.34 / 1',
      caption: 'Built a visually rich spread that blends fashion photography with expressive typography and creative composition.',
    },
  ],
}

const DREAM_CUPS_POSTER: GalleryCollection = {
  slug: 'dream-cups-poster',
  headingStyle: 'script',
  items: [
    { media: { src: dreamCupsLime, alt: 'Dream Cups “Lime” poster on a tablet' }, ratio: '1.39 / 1', width: 0.86, align: 'start' },
    { media: { src: raffaelloPoster, alt: '“Raffaello” poster on a phone held in hand' }, ratio: '1.39 / 1', width: 0.86, align: 'end' },
    { media: { src: pasjonsfruktPoster, alt: '“Pasjonsfrukt” A-frame poster in sunlight' }, ratio: '4.07 / 1', span: 2 },
    { media: { src: dubaiPoster, alt: '“Dubai” poster on a street billboard' }, ratio: '1.39 / 1', width: 0.86, align: 'start' },
    { media: { src: mangoBanner, alt: '“Mango” banner hanging on a building' }, ratio: '1.39 / 1', width: 0.86, align: 'end' },
    { media: { src: ferreroPoster, alt: '“Ferrero Rocher” poster on an advertising column' }, ratio: '1.39 / 1', width: 0.86, align: 'start' },
    { media: { src: jordbaerPoster, alt: '“Jordbær” poster on a tablet' }, ratio: '1.39 / 1', width: 0.86, align: 'end' },
  ],
  carousel: dreamCupsPosterDesigns,
}

const COLLECTIONS: Record<string, GalleryCollection> = {
  [MORE_DESIGNS.slug]: MORE_DESIGNS,
  [MAGAZINE.slug]: MAGAZINE,
  [DREAM_CUPS_POSTER.slug]: DREAM_CUPS_POSTER,
}

export function getCollection(slug: string): GalleryCollection | undefined {
  return COLLECTIONS[slug]
}
