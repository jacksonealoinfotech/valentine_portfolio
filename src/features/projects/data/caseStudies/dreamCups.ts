import brandTestimonial1 from '@/assets/images/dreamCups/trimmed/brandTestimonial-1.png'
import brandTestimonial2 from '@/assets/images/dreamCups/trimmed/Brand_testiminil_2.png'
import heroImage from '@/assets/images/dreamCups/trimmed/dream-cup.png'
import howIDidImage from '@/assets/images/dreamCups/trimmed/howIDid.png'
import infographicsImage from '@/assets/images/dreamCups/trimmed/infographics.png'
import revenueModelImage from '@/assets/images/dreamCups/trimmed/revenue_model.png'
import whatChangedBefore from '@/assets/images/dreamCups/trimmed/whatChanged-1.png'
import whatChangedAfter from '@/assets/images/dreamCups/trimmed/whatChanged-2.png'
import researchDiscovery1 from '@/assets/images/dreamCups/research and discovery/1.png'
import researchDiscovery2 from '@/assets/images/dreamCups/research and discovery/2.png'
import researchDiscovery3 from '@/assets/images/dreamCups/research and discovery/3.png'
import researchDiscovery4 from '@/assets/images/dreamCups/research and discovery/4.png'
import whatIDid1 from '@/assets/images/dreamCups/what i did/1.png'
import whatIDid2 from '@/assets/images/dreamCups/what i did/2.png'
import whyIDid1 from '@/assets/images/dreamCups/why i did/1.png'
import whyIDid2 from '@/assets/images/dreamCups/why i did/2.png'
import whyIDid3 from '@/assets/images/dreamCups/why i did/3.png'
import whyIDid4 from '@/assets/images/dreamCups/why i did/4.png'
import whyIDid5 from '@/assets/images/dreamCups/why i did/5.png'
import whyIDid6 from '@/assets/images/dreamCups/why i did/6.png'
import posterKinder from '@/assets/images/dreamCups/carosel/Kinder 2.png'
import posterLime from '@/assets/images/dreamCups/carosel/Lime 2.png'
import posterOreo from '@/assets/images/dreamCups/carosel/Oreo-1 2.png'
import posterDubai from '@/assets/images/dreamCups/carosel/dubai 2.png'
import posterAll from '@/assets/images/dreamCups/carosel/all 2.png'
import poster1 from '@/assets/images/dreamCups/carosel/poster 23234.png'
import poster2 from '@/assets/images/dreamCups/carosel/poster2 3234.png'
import poster3 from '@/assets/images/dreamCups/carosel/poster 3 2.png'
import poster5 from '@/assets/images/dreamCups/carosel/poster 5 2.png'
import poster6 from '@/assets/images/dreamCups/carosel/poster 6 2.png'
import mockupStrawberry from '@/assets/images/dreamCups/new/Free_iPad_Mockup_2 2.png'
import mockupLime from '@/assets/images/dreamCups/new/Free_iPad_Mockup_4 2.png'
import { projectPath } from '@/constants/routes'
import type { CaseStudy, GallerySection, MediaGroup } from '../../caseStudyTypes'

/** Time each image stays on screen in the auto-scrolling carousels. */
const SLIDE_INTERVAL = 3000

const carousel = (ratio: string, label: string, images: string[], fit?: MediaGroup['fit']): MediaGroup => ({
  ratio,
  fit,
  autoplay: SLIDE_INTERVAL,
  items: images.map((src, i) => ({ src, alt: `${label} ${i + 1}`, tone: 'mist' })),
})

/** The poster coverflow; also shown at the foot of the Dream Cups poster gallery screen. */
export const posterDesigns: GallerySection = {
  kind: 'gallery',
  id: 'poster-designs',
  title: 'Poster Designs',
  ratio: '4 / 5',
  autoplay: SLIDE_INTERVAL,
  items: [
    { src: posterKinder, alt: 'Kinder dessert poster', tone: 'cream' },
    { src: posterLime, alt: 'Lime dessert poster', tone: 'cream' },
    { src: posterOreo, alt: 'Oreo dessert poster', tone: 'cream' },
    { src: posterDubai, alt: 'Dubai chocolate dessert poster', tone: 'cream' },
    { src: posterAll, alt: 'Dream Cups full range poster', tone: 'cream' },
    { src: poster1, alt: 'Dream Cups poster 1', tone: 'cream' },
    { src: poster2, alt: 'Dream Cups poster 2', tone: 'cream' },
    { src: poster3, alt: 'Dream Cups poster 3', tone: 'cream' },
    { src: poster5, alt: 'Raffaello dessert cup poster', tone: 'cream' },
    { src: poster6, alt: 'Jordbær (strawberry) dessert cup poster', tone: 'cream' },
  ],
}

export const dreamCups: CaseStudy = {
  slug: 'dream-cups',
  eyebrow: 'UX / Brand Identity',
  titleLines: [{ text: 'Dream' }, { text: 'cups' }],
  titleSize: 'xl',
  hero: { src: heroImage, alt: 'Dream Cups round sign mounted on a building', tone: 'teal', style: 'framed' },
  meta: [
    { label: 'Role', items: ['Brand Strategist', 'Brand Designer', 'UX Researcher'] },
    { label: 'Duration', items: ['3 weeks'] },
    { label: 'Year', items: ['2025 to present'] },
    {
      label: 'Tools',
      items: ['Figma, Adobe Photoshop, Adobe Illustrator, Miro, NotebookLM, ChatGPT, Claude, FigJam, Google Forms'],
    },
  ],
  problem: [
    'Weak brand identity',
    'Generic visual presence',
    'Inconsistent social content',
    'Low brand recognition',
    'No strategic positioning',
    'Limited customer trust',
    'No emotional connection',
    'Poor marketing consistency',
  ],
  solution: [
    'Complete brand redesign',
    'Unified visual identity',
    'Defined brand strategy',
    'Research-driven decisions',
    'Social media system',
    'Customer-focused messaging',
    'Consistent design language',
    'Modern premium appearance',
  ],
  sections: [
    {
      kind: 'discovery',
      id: 'research-discovery',
      title: 'Research & Discovery',
      cardTitle: 'Discovery',
      items: [
        'Weak visual identity',
        'Generic market presence',
        'Forgettable logo',
        'Inconsistent branding',
        'No emotional positioning',
        'Missing brand personality',
      ],
      media: carousel('1.8 / 1', 'Dream Cups: research and discovery', [
        researchDiscovery1,
        researchDiscovery2,
        researchDiscovery3,
        researchDiscovery4,
      ]),
    },
    {
      kind: 'list',
      id: 'what-i-did',
      title: 'What I Did',
      icon: 'check',
      items: [
        'Built visual identity',
        'Designed logo',
        'Created color palette',
        'Developed typography',
        'Designed social posts',
        'Built brand guidelines',
        'Created marketing assets',
        'Defined positioning',
        'Competitor research',
        'User research',
      ],
      media: carousel('1.6 / 1', 'Dream Cups: what I did', [whatIDid1, whatIDid2]),
      mediaSide: 'right',
      mediaWidth: 0.5,
    },
    {
      kind: 'list',
      id: 'how-i-did',
      title: 'How I Did',
      icon: 'bolt',
      items: [
        'Interviewed target audience',
        'Studied competitors',
        'Analyzed customer behavior',
        'Built moodboards',
        'Explored concepts',
        'Tested visual directions',
        'Refined identity',
        'Applied consistent system',
      ],
      media: { ratio: '1.67 / 1', items: [{ src: howIDidImage, alt: 'Dream Cups SWOT analysis', tone: 'cream' }] },
      mediaSide: 'left',
      mediaWidth: 0.5,
    },
    {
      kind: 'list',
      id: 'why-i-did',
      title: 'Why I Did',
      icon: 'alert',
      items: [
        'Improve recognition',
        'Increase trust',
        'Build consistency',
        'Differentiate competitors',
        'Support business growth',
        'Improve memorability',
        'Create emotional appeal',
        'Encourage repeat purchases',
      ],
      media: carousel(
        '1.42 / 1',
        'Dream Cups: why I did',
        [whyIDid1, whyIDid2, whyIDid3, whyIDid4, whyIDid5, whyIDid6],
        'contain',
      ),
      mediaSide: 'right',
      mediaWidth: 0.5,
    },
    {
      kind: 'compare',
      id: 'what-changed',
      title: 'What Changed',
      before: { src: whatChangedBefore, alt: 'Previous Shanuka’s Dream Cups logo', tone: 'cream' },
      after: { src: whatChangedAfter, alt: 'New Dream Cups logo', tone: 'cream' },
      rows: [
        { before: 'Generic branding', after: 'Memorable identity' },
        { before: 'Weak identity', after: 'Cohesive visuals' },
        { before: 'Inconsistent visuals', after: 'Defined positioning' },
        { before: 'Low recognition', after: 'Stronger trust' },
        { before: 'No positioning', after: 'Premium perception' },
      ],
    },
    posterDesigns,
    {
      kind: 'banner',
      id: 'infographics-metrics',
      title: 'Infographics & Metrics',
      media: { ratio: '3 / 1', items: [{ src: infographicsImage, alt: 'Our market: Oslo — service area map', tone: 'blush' }] },
    },
    {
      kind: 'list',
      id: 'revenue-model',
      title: 'Revenue Model',
      icon: 'cash',
      items: [
        'Direct orders',
        'Gathering packages',
        'Event catering',
        'Seasonal specials',
        'Social media sales',
        'Repeat customers',
      ],
      media: { ratio: '1.9 / 1', items: [{ src: revenueModelImage, alt: 'Dream Cups revenue model infographic', tone: 'dark' }] },
      mediaSide: 'right',
      mediaWidth: 0.5,
    },
    {
      kind: 'banner',
      id: 'digital-mockups',
      title: 'Digital Mockups',
      media: {
        ratio: '2.7 / 1',
        items: [
          { src: mockupStrawberry, alt: 'iPad mockup of the Dream Cups Jordbær (strawberry) dessert cup poster', tone: 'cocoa' },
          { src: mockupLime, alt: 'iPad mockup of the Dream Cups Lime dessert cup poster', tone: 'indigo' },
        ],
      },
    },
    {
      kind: 'metric',
      id: 'conversion-rate',
      title: 'Conversion Rate',
      chartTitle: 'Conversion rate',
      before: 22,
      after: 47,
      headline: '+47%',
      text: 'Conversion rate increased from 22% to 47% through a research-driven rebrand, resulting in stronger customer trust and higher purchase intent.',
    },
    {
      kind: 'testimonials',
      id: 'brand-testimonials',
      title: 'Brand Testimonials',
      quotes: [
        {
          quote:
            'I ordered Dream Cups for a family gathering, and everyone kept asking where the desserts came from. They looked beautiful, tasted homemade, and the new branding made the whole experience feel much more special. I’ll definitely order again.',
          author: 'Sarah',
        },
        {
          quote:
            'The new look immediately caught my attention on Instagram. It feels warm, modern, and trustworthy without trying too hard. The desserts looked exactly as good as they tasted, which made ordering an easy decision.',
          author: 'Marcus',
        },
      ],
      media: {
        ratio: '4.4 / 1',
        items: [
          { src: brandTestimonial1, alt: 'Customer feedback message in Norwegian', tone: 'cream' },
          { src: brandTestimonial2, alt: 'Customer message thanking Dream Cups for birthday desserts', tone: 'mist' },
        ],
      },
    },
  ],
  conclusion: {
    text: 'Strategy drives design. Consistency builds trust. Research improves decisions. Branding shapes perception. Small businesses deserve strategy.',
    cta: { label: 'View next project', to: projectPath('hello') },
  },
}
