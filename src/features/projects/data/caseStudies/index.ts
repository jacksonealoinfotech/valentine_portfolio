import type { CaseStudy } from '../../caseStudyTypes'
import { dreamCups } from './dreamCups'
import { hello } from './hello'
import { mtEducational } from './mtEducational'

const CASE_STUDIES: Record<string, CaseStudy> = {
  [dreamCups.slug]: dreamCups,
  [hello.slug]: hello,
  [mtEducational.slug]: mtEducational,
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES[slug]
}
