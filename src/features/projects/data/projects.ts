import { projectPath, ROUTES } from '@/constants/routes'
import type { Project } from '../types'

/**
 * Static project data. When a CMS/API exists, replace with
 * `features/projects/services/projectsService.ts` using `http` from '@/services/api'.
 *
 * Adding real images: put files in `src/assets/images/projects/`, import them at the
 * top of this file (`import dreamCupsCover from '@/assets/images/projects/dream-cups.jpg'`)
 * and set `src: dreamCupsCover` on the matching media item. The placeholder disappears.
 */
export const PROJECTS: Project[] = [
  {
    slug: 'dream-cups',
    detail: 'caseStudy',
    title: 'Dream Cups',
    period: '2025 to Present',
    tags: ['Branding', 'Brand Research', 'UI/UX Research'],
    caseStudy: {
      label: '2025 · Branding',
      media: [{ alt: 'Dream Cups brand collage — packaging, typography and colour exploration', tone: 'cream' }],
    },
  },
  {
    slug: 'hello',
    detail: 'caseStudy',
    title: 'Hello.',
    period: 'Duration 3 Months',
    tags: ['UX Researcher', 'Personal Projects', 'UI Design', 'Information Architecture', 'Branding'],
    caseStudy: {
      label: '3 Months · UI Design',
      media: [{ alt: 'Hello app on a phone held against an orange backdrop', tone: 'ember' }],
    },
  },
  {
    slug: 'mt-educational-consultation',
    detail: 'caseStudy',
    title: 'MT Educational Consultation',
    period: '2024',
    tags: ['Visual Arts', 'Typography'],
    caseStudy: {
      label: 'Client Project · 2 Weeks',
      media: [{ alt: 'Mother Teresa Educational Services logo', tone: 'dark' }],
    },
  },
  {
    slug: 'graphics-designs',
    detail: 'gallery',
    title: 'Graphics Design',
    period: 'ONGOING',
    tags: ['Visual Arts', 'Typography'],
    caseStudy: {
      summary: 'Visual experiments in typography, focusing on Kinetic Logic and high-speed motion in static layouts.',
      media: [
        { alt: 'Editorial magazine spread', tone: 'cream' },
        { alt: 'Onam festival poster', tone: 'leaf' },
        { alt: 'Dream Cups Raffaello promotion on a phone', tone: 'ember' },
      ],
    },
  },
]

/** Where a project card should link to. */
export function projectHref(project: Project): string {
  return project.detail === 'gallery' ? ROUTES.gallery : projectPath(project.slug)
}

/** The project that follows `slug` in the list (wraps around). */
export function getNextProject(slug: string): Project | undefined {
  const index = PROJECTS.findIndex((project) => project.slug === slug)
  return index === -1 ? undefined : PROJECTS[(index + 1) % PROJECTS.length]
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug)
}
