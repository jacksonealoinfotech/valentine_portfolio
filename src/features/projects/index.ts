/** Public API of the projects feature. */
export { CaseStudyCard, type CaseStudyCardProps } from './components/CaseStudyCard'
export { ProjectCard, type ProjectCardProps } from './components/ProjectCard'
export { ProjectList, type ProjectListItem } from './components/ProjectList'
export { PROJECTS, getProjectBySlug } from './data/projects'
export { toProjectListItem } from './utils'
export type { Project, ProjectMedia } from './types'
