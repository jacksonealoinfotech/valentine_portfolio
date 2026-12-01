import brandTestimonial1 from '@/assets/images/dreamCups/trimmed/brandTestimonial-1.png'
import brandTestimonial2 from '@/assets/images/dreamCups/trimmed/Brand_testiminil_2.png'
import heroImage from '@/assets/images/dreamCups/trimmed/dream-cup.png'
import howIDidImage from '@/assets/images/dreamCups/trimmed/howIDid.png'
import infographicsImage from '@/assets/images/dreamCups/trimmed/infographics.png'
import researchDiscoveryImage from '@/assets/images/dreamCups/trimmed/research_discovery.png'
import revenueModelImage from '@/assets/images/dreamCups/trimmed/revenue_model.png'
import whatChangedBefore from '@/assets/images/dreamCups/trimmed/whatChanged-1.png'
import whatChangedAfter from '@/assets/images/dreamCups/trimmed/whatChanged-2.png'
import whatIDidImage from '@/assets/images/dreamCups/trimmed/whatIDid.png'
import whyIDidImage from '@/assets/images/dreamCups/trimmed/whyIDid.png'
import { projectPath } from '@/constants/routes'
import type { CaseStudy } from '../../caseStudyTypes'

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
      media: {
        ratio: '2.05 / 1',
        items: [{ src: researchDiscoveryImage, alt: 'Dream Cups sign on a brick wall', tone: 'mist', caption: 'Early Ideation Sketches' }],
      },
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
      media: { ratio: '1.77 / 1', items: [{ src: whatIDidImage, alt: 'Logo sketches beside a laptop on a desk', tone: 'mist' }] },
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
      media: { ratio: '1.42 / 1', items: [{ src: whyIDidImage, alt: 'Dream Cups menu and social media mockups', tone: 'mist' }] },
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
