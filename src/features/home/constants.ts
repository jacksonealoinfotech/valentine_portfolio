import { ROUTES } from '@/constants/routes'
import { PROJECTS, toProjectListItem, type ProjectListItem } from '@/features/projects'

/** Cards shown on the home page: featured projects + a testimonials teaser. */
export const FEATURED_WORK: ProjectListItem[] = [
  ...PROJECTS.map(toProjectListItem),
  {
    id: 'client-testimonials',
    title: 'Client Testimonial',
    tags: ['Branding', 'Brand Research', 'UI/UX Research'],
    to: ROUTES.testimonials,
  },
]

/** Phrases that cycle under the hero headline, in order. */
export const HERO_TRAITS = [
  'Detail Oriented',
  'Brand Aware',
  'Research Driven',
  'Problem Framing & Solving',
  'Strategy Minded',
  'Critical Thinking',
  'Business Centric',
  'Consumer Psychology',
  'User Centric',
  'Analytical & Intentional',
] as const

/** Home copy — edit here, not in components. */
export const HOME_COPY = {
  work: {
    eyebrow: 'Selected Work',
    title: 'Brands and products, grounded in research.',
    description:
      'Case studies, identity systems and visual explorations — each one shaped by understanding people first.',
  },
  contact: {
    eyebrow: 'Start a conversation',
    title: 'Have a project in mind?',
    accent: 'Let’s talk.',
    description: 'From brand strategy to UX research — tell me what you’re building and where it needs to go.',
  },
} as const
