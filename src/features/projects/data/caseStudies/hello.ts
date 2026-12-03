import heroImage from '@/assets/images/hello/trimmed/hello.png'
import designChallengeImage from '@/assets/images/hello/trimmed/design_challenge.png'
import researchGoalsImage from '@/assets/images/hello/trimmed/research_goals.png'
import howIDid1 from '@/assets/images/hello/how i did/1.png'
import howIDid2 from '@/assets/images/hello/how i did/2.png'
import howIDid3 from '@/assets/images/hello/how i did/3.png'
import howIDid4 from '@/assets/images/hello/how i did/4.png'
import howIDid5 from '@/assets/images/hello/how i did/5.png'
import howIDid6 from '@/assets/images/hello/how i did/6.png'
import revenueModelImage from '@/assets/images/hello/trimmed/revenueModel.png'
import interface1 from '@/assets/images/hello/interface1.png'
import interface2 from '@/assets/images/hello/interface2.png'
import interface3 from '@/assets/images/hello/interface3.png'
import interface4 from '@/assets/images/hello/interface4.png'
import interface5 from '@/assets/images/hello/interface5.png'
import interface6 from '@/assets/images/hello/interface6.png'
import wireframe1 from '@/assets/images/hello/wireframe/1.png'
import wireframe2 from '@/assets/images/hello/wireframe/2.png'
import wireframe3 from '@/assets/images/hello/wireframe/3.png'
import wireframe4 from '@/assets/images/hello/wireframe/4.png'
import wireframe5 from '@/assets/images/hello/wireframe/5.png'
import wireframe6 from '@/assets/images/hello/wireframe/6.png'
import wireframe7 from '@/assets/images/hello/wireframe/7.png'
import wireframe8 from '@/assets/images/hello/wireframe/8.png'
import whatIDid1 from '@/assets/images/hello/what i did/1.png'
import whatIDid2 from '@/assets/images/hello/what i did/2.png'
import whatIDid3 from '@/assets/images/hello/what i did/3.png'
import whatIDid4 from '@/assets/images/hello/what i did/4.png'
import whyIDid1 from '@/assets/images/hello/why i did/1.png'
import whyIDid2 from '@/assets/images/hello/why i did/2.png'
import whyIDid3 from '@/assets/images/hello/why i did/3.png'
import whyIDid4 from '@/assets/images/hello/why i did/4.png'
import researchMethods1 from '@/assets/images/hello/reasearch Methods/1.png'
import researchMethods2 from '@/assets/images/hello/reasearch Methods/2.png'
import researchMethods3 from '@/assets/images/hello/reasearch Methods/3.png'
import researchMethods4 from '@/assets/images/hello/reasearch Methods/4.png'
import researchMethods5 from '@/assets/images/hello/reasearch Methods/5.png'
import successCriteria1 from '@/assets/images/hello/success criteria/1.png'
import successCriteria2 from '@/assets/images/hello/success criteria/2.png'
import successCriteria3 from '@/assets/images/hello/success criteria/3.png'
import successCriteria4 from '@/assets/images/hello/success criteria/4.png'
import successCriteria5 from '@/assets/images/hello/success criteria/5.png'
import successCriteria6 from '@/assets/images/hello/success criteria/6.png'
import successCriteria7 from '@/assets/images/hello/success criteria/7.png'
import { projectPath } from '@/constants/routes'
import type { CaseStudy, MediaGroup } from '../../caseStudyTypes'

/** Time each image stays on screen in the auto-scrolling carousels. */
const SLIDE_INTERVAL = 3000

const carousel = (ratio: string, label: string, images: string[]): MediaGroup => ({
  ratio,
  autoplay: SLIDE_INTERVAL,
  items: images.map((src, i) => ({ src, alt: `${label} ${i + 1}`, tone: 'teal' })),
})

export const hello: CaseStudy = {
  slug: 'hello',
  eyebrow: 'UX / UI / Brand Identity',
  titleLines: [{ text: 'Hello.' }],
  titleSize: 'xl',
  hero: { src: heroImage, alt: 'Hello app home screen: “Hi Val, here’s what you need today”', tone: 'teal', style: 'framed' },
  meta: [
    {
      label: 'Role',
      dashed: true,
      items: ['UX/UI Designer', 'UX Researcher', 'Brand Strategist', 'Interaction Designer', 'Prototype Developer'],
    },
    { label: 'Duration', items: ['4 Weeks', 'Research to Prototype', 'Self-paced Project'] },
    { label: 'Year', items: ['2026'] },
    {
      label: 'Category',
      items: ['UX Case Study', 'Mobile App', 'Migration Support', 'Information Design', 'Personal Project'],
    },
    {
      label: 'Tools',
      dashed: true,
      columns: 2,
      items: ['Adobe Photoshop', 'Adobe Illustrator', 'Miro', 'Claude', 'Google Forms', 'Figma', 'FigJam', 'ChatGPT'],
    },
  ],
  problem: [
    'Overwhelming relocation process',
    'Scattered essential information',
    'Cultural adaptation difficulties',
    'Language barriers persist',
    'No unified platform',
  ],
  solution: [
    'One centralized platform',
    'Simplified onboarding journey',
    'Context-aware guidance',
    'Local cultural assistance',
    'Personalized recommendations',
  ],
  sections: [
    {
      kind: 'discovery',
      id: 'design-challenge',
      title: 'Design Challenge',
      cardTitle: 'Discovery',
      items: [
        'Simplify overwhelming processes',
        'Build user confidence',
        'Prioritize essential information',
        'Reduce learning curve',
        'Create intuitive experience',
      ],
      media: {
        ratio: '2.11 / 1',
        // The "Early Ideation Sketches" label is part of the image itself.
        items: [{ src: designChallengeImage, alt: 'Hands holding a phone showing the Communication screen' }],
      },
    },
    {
      kind: 'list',
      id: 'research-goals',
      title: 'Research Goals',
      icon: 'check',
      items: [
        'Discover opportunities',
        'Validate assumptions',
        'Analyze competitors',
        'Understand user frustrations',
        'Identify missing features',
      ],
      media: { ratio: '1.68 / 1', items: [{ src: researchGoalsImage, alt: 'Hello app icon on a phone beside a speaker' }] },
      mediaSide: 'left',
      mediaWidth: 0.5,
    },
    {
      kind: 'list',
      id: 'what-i-did',
      title: 'What I Did',
      icon: 'check',
      items: [
        'Conducted UX research',
        'Defined user personas',
        'Designed user flows',
        'Created interface system',
        'Built interactive prototype',
      ],
      media: carousel('1.65 / 1', 'Hello: what I did', [whatIDid1, whatIDid2, whatIDid3, whatIDid4]),
      mediaSide: 'right',
      mediaWidth: 0.5,
    },
    {
      kind: 'list',
      id: 'how-i-did',
      title: 'How I Did',
      icon: 'bolt',
      items: [
        'Competitor benchmarking',
        'User journey mapping',
        'Prototype usability testing',
        'Wireframing iterations',
        'High-fidelity UI design',
      ],
      media: carousel('1.5 / 1', 'Hello: how I did', [howIDid1, howIDid2, howIDid3, howIDid4, howIDid5, howIDid6]),
      mediaSide: 'left',
      mediaWidth: 0.5,
    },
    {
      kind: 'list',
      id: 'why-i-did',
      title: 'Why I Did',
      icon: 'alert',
      items: [
        'Practice end-to-end UX',
        'Improve research skills',
        'Solve realistic problem',
        'Build stronger portfolio',
        'Explore product thinking',
      ],
      media: carousel('1.5 / 1', 'Hello: why I did', [whyIDid1, whyIDid2, whyIDid3, whyIDid4]),
      mediaSide: 'right',
      mediaWidth: 0.5,
    },
    {
      kind: 'screens',
      id: 'interfaces',
      title: 'Interfaces',
      screens: [
        { src: interface1, alt: 'Splash screen with app icon', tone: 'teal' },
        { src: interface2, alt: 'Hello. logo screen', tone: 'teal' },
        { src: interface3, alt: 'Home: Hi Val, here’s what you need today', tone: 'teal' },
        { src: interface4, alt: 'Search screen', tone: 'cream' },
        { src: interface5, alt: 'Saved categories', tone: 'cream' },
        { src: interface6, alt: 'Etiquette guide', tone: 'cream' },
      ],
    },
    {
      kind: 'screens',
      id: 'wireframes',
      title: 'Wireframes',
      screens: [wireframe1, wireframe2, wireframe3, wireframe4, wireframe5, wireframe6, wireframe7, wireframe8].map(
        (src, i) => ({ src, alt: `Hello wireframe ${i + 1}`, tone: 'cream' as const }),
      ),
    },
    {
      kind: 'list',
      id: 'research-methods',
      title: 'Research Methods',
      icon: 'check',
      items: ['Secondary Research', 'Competitor Analysis', 'User Interviews', 'Affinity Mapping', 'Journey Mapping'],
      media: carousel('1.5 / 1', 'Hello: research methods', [
        researchMethods1,
        researchMethods2,
        researchMethods3,
        researchMethods4,
        researchMethods5,
      ]),
      mediaSide: 'right',
      mediaWidth: 0.5,
    },
    {
      kind: 'list',
      id: 'revenue-model',
      title: 'Revenue Model',
      icon: 'cash',
      items: [
        'Freemium subscription',
        'Premium migration tools',
        'Partner commissions',
        'Local business listings',
        'Sponsored services',
      ],
      media: { ratio: '1.42 / 1', items: [{ src: revenueModelImage, alt: 'Laptop showing the Hello web login' }] },
      mediaSide: 'right',
      mediaWidth: 0.5,
    },
    {
      kind: 'list',
      id: 'success-criteria',
      title: 'Success Criteria',
      icon: 'alert',
      items: ['Faster onboarding', 'Easier navigation', 'Reduced confusion', 'Higher usability', 'Positive prototype feedback'],
      media: carousel('1.41 / 1', 'Hello: success criteria', [
        successCriteria1,
        successCriteria2,
        successCriteria3,
        successCriteria4,
        successCriteria5,
        successCriteria6,
        successCriteria7,
      ]),
      mediaSide: 'right',
      mediaWidth: 0.5,
    },
  ],
  conclusion: {
    text: 'Solved meaningful problem, Strengthened UX workflow, Balanced usability and aesthetics, Learned iterative design, Foundation for future product.',
    cta: { label: 'View next project', to: projectPath('mt-educational-consultation') },
  },
}
