import heroLogo from '@/assets/images/mtCounsultancy/trimmed/mt_consultancy.png'
import whatIDidImage from '@/assets/images/mtCounsultancy/trimmed/whatIDid.png'
import howIDidImage from '@/assets/images/mtCounsultancy/trimmed/howIDid.png'
import whyIDidImage from '@/assets/images/mtCounsultancy/trimmed/whyIDid.png'
import researchProcessImage from '@/assets/images/mtCounsultancy/trimmed/researchProcgressProcess.png'
import { ROUTES } from '@/constants/routes'
import type { CaseStudy } from '../../caseStudyTypes'

export const mtEducational: CaseStudy = {
  slug: 'mt-educational-consultation',
  eyebrow: 'UX / Brand Identity',
  titleLines: [{ text: 'MT', accent: true }, { text: 'Educational' }, { text: 'Consultancy' }],
  titleSize: 'lg',
  hero: { src: heroLogo, alt: 'Mother Teresa Educational Services logo', tone: 'dark', style: 'bracket' },
  meta: [
    { label: 'Role', items: ['Brand & Visual Designer'] },
    { label: 'Duration', items: ['5 months'] },
    { label: 'Category', items: ['Brand Guidance · Visual Design'] },
    { label: 'Tools', items: ['Figma · Photoshop · Canva · Illustrator'] },
  ],
  problem: [
    'Inconsistent visual communication',
    'Posters lacked clear hierarchy',
    'Services weren’t visually differentiated',
  ],
  solution: ['Clearer visual direction', 'Structured promotional poster system', 'Consistent brand communication'],
  sections: [
    {
      kind: 'list',
      id: 'what-i-did',
      title: 'What I Did',
      icon: 'check',
      items: ['Guided brand visuals', 'Designed promotional posters', 'Improved information hierarchy', 'Refined layouts and messaging'],
      media: { ratio: '3 / 4', items: [{ src: whatIDidImage, alt: 'B.Sc Nursing admission poster on a street billboard' }] },
      mediaSide: 'right',
      mediaWidth: 0.36,
    },
    {
      kind: 'list',
      id: 'how-i-did',
      title: 'How I Did',
      icon: 'bolt',
      items: [
        'Audited existing visual materials',
        'Identified recurring communication issues',
        'Studied competitors',
        'Iterated designs with feedback',
        'Established visual direction',
      ],
      media: { ratio: '3 / 4', items: [{ src: howIDidImage, alt: 'Laasya College of Nursing admission poster' }] },
      mediaSide: 'left',
      mediaWidth: 0.36,
    },
    {
      kind: 'list',
      id: 'why-i-did',
      title: 'Why I Did',
      icon: 'alert',
      items: ['Improve brand clarity', 'Make services easier to understand', 'Strengthen visual credibility'],
      media: { ratio: '3 / 4', items: [{ src: whyIDidImage, alt: 'Admission poster displayed on a roadside stand' }] },
      mediaSide: 'left',
      mediaWidth: 0.36,
    },
    {
      kind: 'list',
      id: 'research-process-progress',
      title: 'Research, Process & Progress',
      icon: 'alert',
      items: ['Existing-material review', 'Visual direction exploration', 'Poster concepts', 'Feedback & iterations', 'Final designs'],
      media: { ratio: '3 / 4', items: [{ src: researchProcessImage, alt: 'Final Laasya admission poster' }] },
      mediaSide: 'right',
      mediaWidth: 0.36,
    },
    {
      kind: 'compare',
      id: 'what-changed',
      title: 'What Changed',
      rows: [
        { before: 'Inconsistent visuals', after: 'Consistent visual direction' },
        { before: 'Cluttered information', after: 'Clearer hierarchy' },
        { before: 'Generic posters', after: 'Purposeful communication' },
        { before: 'Mixed visual styles', after: 'Cohesive brand presence' },
        { before: 'Hard-to-scan content', after: 'Easier to understand' },
      ],
    },
    {
      kind: 'testimonials',
      id: 'brand-testimonials',
      title: 'Brand Testimonials',
      quotes: [
        {
          quote:
            'They really helped me understand the whole admission process in a simple, stress-free way. I was confused about forms, deadlines, and requirements before, but they guided me step by step and made everything much easier to handle.',
          author: 'Rajesh',
        },
        {
          quote:
            'I felt a lot more confident choosing my college and city. Their advice helped me look beyond rankings and focus on what actually fit my goals, budget, and comfort. It really helped me make a better decision.',
          author: 'Mira Mol',
        },
      ],
    },
  ],
  conclusion: {
    text: 'A clearer visual system made the consultancy’s communication more consistent and easier to understand.',
    cta: { label: 'Gallery', to: ROUTES.gallery },
  },
}
