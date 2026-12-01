import type { Project } from './types'

/** Copy for the Projects screen. Edit wording here, not in components. */
export const PROJECTS_COPY = {
  eyebrow: 'Selected work',
  title: 'Project —',
  accent: '‘case studies’',
  intro: 'Brand, research and interface work — from early discovery through to the final pixel.',
  filterLabel: 'Filter projects',
  empty: {
    title: 'Case studies are on their way',
    text: 'New work is being written up. In the meantime, see what clients say.',
  },
} as const

export type ProjectFilter = 'all' | Project['detail']

/** URL value (`?type=`) ↔ filter, kept human-readable for shared links. */
export const FILTER_PARAM: Record<Exclude<ProjectFilter, 'all'>, string> = {
  caseStudy: 'case-studies',
  gallery: 'visual-design',
}

export const FILTER_LABEL: Record<ProjectFilter, string> = {
  all: 'All work',
  caseStudy: 'Case studies',
  gallery: 'Visual design',
}

/** CTA wording per destination type. */
export const CTA_LABEL: Record<Project['detail'], string> = {
  caseStudy: 'Read case study',
  gallery: 'Open gallery',
}
