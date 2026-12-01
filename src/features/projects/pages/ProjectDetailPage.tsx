import { useLoaderData } from 'react-router'
import { CaseStudyView } from '../components/caseStudy/CaseStudyView'
import type { projectDetailLoader } from './projectDetailLoader'

export default function ProjectDetailPage() {
  const study = useLoaderData<typeof projectDetailLoader>()
  return <CaseStudyView study={study} />
}
