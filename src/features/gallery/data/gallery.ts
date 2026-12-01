import carousel1 from '@/assets/images/graphicDesigns/trimmed/carousel1.png'
import carousel2 from '@/assets/images/graphicDesigns/trimmed/carousel2.png'
import carousel3 from '@/assets/images/graphicDesigns/trimmed/carousel3.png'
import carousel4 from '@/assets/images/graphicDesigns/trimmed/carousel4.png'
import carousel5 from '@/assets/images/graphicDesigns/trimmed/carousel5.png'
import carousel6 from '@/assets/images/graphicDesigns/trimmed/carousel6.png'
import carousel7 from '@/assets/images/graphicDesigns/trimmed/carousel7.png'
import carousel8 from '@/assets/images/graphicDesigns/trimmed/carousel8.png'
import magazineCover from '@/assets/images/graphicDesigns/trimmed/magazine.png'
import dreamCupsCover from '@/assets/images/graphicDesigns/trimmed/dreamcups.png'
import moreDesignsCover from '@/assets/images/graphicDesigns/trimmed/moredesign.png'
import type { GalleryContent } from '../types'

/**
 * Gallery content. To add real artwork, import the file from `@/assets/images/graphicDesigns/`
 * and set it as `src` on the media item — the placeholder is replaced automatically.
 */
export const GALLERY: GalleryContent = {
  introLines: [
    'A collection of posters, brand visuals, campaigns, and experiments where ideas',
    'get a little more colourful, a little more intentional, and hopefully, a lot harder to ignore.',
  ],
  tagline: { lead: 'Ideas With A', accent: 'Visual Voice' },
  carousel: [
    { src: carousel1, alt: 'Onam Aashamsakal festival poster' },
    { src: carousel2, alt: 'Toni & Guy 30% off salon offer social post' },
    { src: carousel3, alt: 'iPhone 17 fold-out brochure on a yellow background' },
    { src: carousel4, alt: 'Bingo Chilli Chatka chips packet with flying chips' },
    { src: carousel5, alt: 'Mysore Sandal Soap packaging' },
    { src: carousel6, alt: 'The Virgin Orchard restaurant menu on a table' },
    { src: carousel7, alt: '“Smile-worthy Meals” burger promotional poster' },
    { src: carousel8, alt: 'Aryan premium dry fruits pouches' },
  ],
  carouselStart: 1,
  showcase: [
    {
      id: 'magazine',
      title: 'Magazine',
      description:
        'Designed visually engaging magazine layouts with a focus on typography, composition, imagery, and clear visual hierarchy.',
      media: { src: magazineCover, alt: 'Magazine spread: “Tales of her” and “Ana de Armas”' },
    },
    {
      id: 'dream-cups-poster',
      title: 'Dream Cups poster',
      description:
        'Created eye-catching posters that combine strong visuals, typography, and layout to communicate ideas clearly and attract attention.',
      media: { src: dreamCupsCover, alt: 'Dream Cups “Lime” poster shown on a tablet' },
    },
    {
      id: 'more-designs',
      title: 'More Designs',
      description:
        'Created eye-catching posters that combine strong visuals, typography, and layout to communicate ideas clearly and attract attention.',
      media: { src: moreDesignsCover, alt: 'Golf brand mark printed on a golf ball on a tee' },
    },
  ],
}
