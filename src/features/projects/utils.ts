import type { ProjectListItem } from './components/ProjectList'
import { projectHref } from './data/projects'
import type { Project } from './types'

/** Maps a Project to the props the card list needs. */
export function toProjectListItem(project: Project): ProjectListItem {
  return {
    id: project.slug,
    title: project.title,
    meta: project.period,
    tags: project.tags,
    to: projectHref(project),
  }
}
