import heroLogo from '@/assets/images/mtCounsultancy/trimmed/mt_consultancy.png'
import whatIDid1 from '@/assets/images/mtCounsultancy/what i did/1.png'
import whatIDid2 from '@/assets/images/mtCounsultancy/what i did/2.png'
import whatIDid3 from '@/assets/images/mtCounsultancy/what i did/3.png'
import whatIDid4 from '@/assets/images/mtCounsultancy/what i did/4.png'
import whatIDid5 from '@/assets/images/mtCounsultancy/what i did/5.png'
import howIDid1 from '@/assets/images/mtCounsultancy/how i did/1.png'
import howIDid2 from '@/assets/images/mtCounsultancy/how i did/2.png'
import howIDid3 from '@/assets/images/mtCounsultancy/how i did/3.png'
import howIDid4 from '@/assets/images/mtCounsultancy/how i did/4.png'
import howIDid5 from '@/assets/images/mtCounsultancy/how i did/5.png'
import researchProcessImage from '@/assets/images/mtCounsultancy/trimmed/researchProcgressProcess.png'
import { ROUTES } from '@/constants/routes'
import type { CaseStudy, MediaGroup } from '../../caseStudyTypes'

/** Time each image stays on screen in the auto-scrolling carousels. */
const SLIDE_INTERVAL = 3000

const whatIDidMedia: MediaGroup = {
  ratio: '3 / 4',
  autoplay: SLIDE_INTERVAL,
  items: [whatIDid1, whatIDid2, whatIDid3, whatIDid4, whatIDid5].map((src, i) => ({
    src,
    alt: `MT Consultancy poster design ${i + 1}`,
  })),
}

const howIDidMedia: MediaGroup = {
  ratio: '3 / 4',
  autoplay: SLIDE_INTERVAL,
  items: [howIDid1, howIDid2, howIDid3, howIDid4, howIDid5].map((src, i) => ({
    src,
    alt: `MT Consultancy design process ${i + 1}`,
  })),
}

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
      media: whatIDidMedia,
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
      media: howIDidMedia,
      mediaSide: 'left',
      mediaWidth: 0.36,
    },
    {
      kind: 'list',
      id: 'why-i-did',
      title: 'Why I Did',
      icon: 'alert',
      items: ['Improve brand clarity', 'Make services easier to understand', 'Strengthen visual credibility'],
      media: whatIDidMedia,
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
