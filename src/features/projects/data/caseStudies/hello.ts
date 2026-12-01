import heroImage from '@/assets/images/hello/trimmed/hello.png'
import designChallengeImage from '@/assets/images/hello/trimmed/design_challenge.png'
import researchGoalsImage from '@/assets/images/hello/trimmed/research_goals.png'
import whatIDidImage from '@/assets/images/hello/trimmed/whatIDid.png'
import howIDidImage from '@/assets/images/hello/trimmed/howIdid.png'
import whyIDidImage from '@/assets/images/hello/trimmed/whyIDid.png'
import researchMethodsImage from '@/assets/images/hello/trimmed/reasearchMethods.png'
import revenueModelImage from '@/assets/images/hello/trimmed/revenueModel.png'
import successCriteriaImage from '@/assets/images/hello/trimmed/success_criteria.png'
import interface1 from '@/assets/images/hello/interface1.png'
import interface2 from '@/assets/images/hello/interface2.png'
import interface3 from '@/assets/images/hello/interface3.png'
import interface4 from '@/assets/images/hello/interface4.png'
import interface5 from '@/assets/images/hello/interface5.png'
import interface6 from '@/assets/images/hello/interface6.png'
import { projectPath } from '@/constants/routes'
import type { CaseStudy } from '../../caseStudyTypes'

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
      media: { ratio: '1.69 / 1', items: [{ src: whatIDidImage, alt: 'Information architecture diagram' }] },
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
      media: {
        ratio: '1.79 / 1',
        items: [{ src: howIDidImage, alt: 'Hand holding a phone showing a “Quick heads up” visa expiry alert in the Hello app' }],
      },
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
      media: { ratio: '1.72 / 1', items: [{ src: whyIDidImage, alt: 'Laptop showing “Let’s Bridge the Cultural gap”' }] },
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
      kind: 'list',
      id: 'research-methods',
      title: 'Research Methods',
      icon: 'check',
      items: ['Secondary Research', 'Competitor Analysis', 'User Interviews', 'Affinity Mapping', 'Journey Mapping'],
      media: {
        ratio: '1.71 / 1',
        items: [{ src: researchMethodsImage, alt: 'Hello app icon on a phone beside a speaker' }],
      },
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
      media: { ratio: '1.44 / 1', items: [{ src: successCriteriaImage, alt: 'Research synthesis board with sticky notes' }] },
      mediaSide: 'right',
      mediaWidth: 0.5,
    },
  ],
  conclusion: {
    text: 'Solved meaningful problem, Strengthened UX workflow, Balanced usability and aesthetics, Learned iterative design, Foundation for future product.',
    cta: { label: 'View next project', to: projectPath('mt-educational-consultation') },
  },
}
