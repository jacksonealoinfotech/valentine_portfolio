import type { GalleryContent } from '../types'

/**
 * Gallery content. To add real artwork, import the file from `@/assets/images/gallery/`
 * and set it as `src` on the media item — the placeholder is replaced automatically.
 */
export const GALLERY: GalleryContent = {
  introLines: [
    'A collection of posters, brand visuals, campaigns, and experiments where ideas',
    'get a little more colourful, a little more intentional, and hopefully, a lot harder to ignore.',
  ],
  tagline: { lead: 'Ideas With A', accent: 'Visual Voice' },
  carousel: [
    { alt: '“Learn UI/UX Designing” course poster', tone: 'dark' },
    { alt: 'Onam Aashamsakal festival poster', tone: 'leaf' },
    { alt: 'Magazine spread mockup', tone: 'mist' },
    { alt: 'Dream Cups “Lime” dessert poster', tone: 'indigo' },
    { alt: 'Golf club mark printed on a golf ball', tone: 'crimson' },
  ],
  carouselStart: 1,
  showcase: [
    {
      id: 'magazine',
      title: 'Magazine',
      description:
        'Designed visually engaging magazine layouts with a focus on typography, composition, imagery, and clear visual hierarchy.',
      media: { alt: 'Magazine spread: “Tales of her” and “Ana de Armas”', tone: 'crimson' },
    },
    {
      id: 'dream-cups-poster',
      title: 'Dream Cups poster',
      description:
        'Created eye-catching posters that combine strong visuals, typography, and layout to communicate ideas clearly and attract attention.',
      media: { alt: 'Dream Cups “Lime” poster shown on a tablet', tone: 'indigo' },
    },
    {
      id: 'more-designs',
      title: 'More Designs',
      description:
        'Created eye-catching posters that combine strong visuals, typography, and layout to communicate ideas clearly and attract attention.',
      media: { alt: 'Golf brand mark printed on a golf ball on a tee', tone: 'mist' },
    },
  ],
}
