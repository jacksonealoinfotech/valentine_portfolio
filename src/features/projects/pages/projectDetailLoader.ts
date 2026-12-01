import { redirect, type LoaderFunctionArgs } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { getCaseStudy } from '../data/caseStudies'
import { getProjectBySlug } from '../data/projects'

/**
 * Resolves the case study before render.
 * - gallery-type projects redirect to the gallery screen
 * - unknown slugs become a 404 handled by RouteError
 */
export function projectDetailLoader({ params }: LoaderFunctionArgs) {
  const project = getProjectBySlug(params.slug ?? '')
  if (!project) throw new Response('Project not found', { status: 404 })
  if (project.detail === 'gallery') throw redirect(ROUTES.gallery)

  const study = getCaseStudy(project.slug)
  if (!study) throw new Response('Case study not found', { status: 404 })
  return study
}
