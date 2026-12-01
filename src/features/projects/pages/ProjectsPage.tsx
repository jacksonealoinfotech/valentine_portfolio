import { AnimatePresence, m } from 'motion/react'
import { useSearchParams } from 'react-router'
import { Container } from '@/components/ui'
import { EASE } from '@/utils/motion'
import { CaseStudyCard } from '../components/CaseStudyCard'
import { ProjectFilter, type ProjectFilterOption } from '../components/ProjectFilter'
import { ProjectsEmpty } from '../components/ProjectsEmpty'
import { ProjectsHeader } from '../components/ProjectsHeader'
import { FILTER_LABEL, FILTER_PARAM, PROJECTS_COPY, type ProjectFilter as Filter } from '../constants'
import { PROJECTS } from '../data/projects'
import type { Project } from '../types'
import styles from './ProjectsPage.module.css'

const KINDS = Object.keys(FILTER_PARAM) as Array<Project['detail']>

/** Filter options derived from the data: only kinds that have projects, plus "All". */
const OPTIONS: ProjectFilterOption<Filter>[] = [
  { value: 'all', label: FILTER_LABEL.all, count: PROJECTS.length },
  ...KINDS.map((kind) => ({
    value: kind,
    label: FILTER_LABEL[kind],
    count: PROJECTS.filter((project) => project.detail === kind).length,
  })).filter((option) => option.count > 0),
]

/** Hide the control when it couldn't narrow anything down. */
const SHOW_FILTER = OPTIONS.length > 2

function parseFilter(param: string | null): Filter {
  const match = KINDS.find((kind) => FILTER_PARAM[kind] === param)
  return match && SHOW_FILTER ? match : 'all'
}

export default function ProjectsPage() {
  const [params, setParams] = useSearchParams()
  const filter = parseFilter(params.get('type'))
  const visible = filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.detail === filter)

  const setFilter = (next: Filter) => {
    setParams(
      (prev) => {
        const updated = new URLSearchParams(prev)
        if (next === 'all') updated.delete('type')
        else updated.set('type', FILTER_PARAM[next])
        return updated
      },
      { replace: true, preventScrollReset: true },
    )
  }

  return (
    <>
      <ProjectsHeader
        count={PROJECTS.length}
        toolbar={
          SHOW_FILTER && (
            <ProjectFilter options={OPTIONS} value={filter} onChange={setFilter} label={PROJECTS_COPY.filterLabel} />
          )
        }
      />

      <Container size="content" className={styles.section}>
        <p className="visually-hidden" aria-live="polite">
          {`Showing ${visible.length} ${visible.length === 1 ? 'project' : 'projects'}`}
        </p>

        {visible.length === 0 ? (
          <ProjectsEmpty />
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <m.ul
              key={filter}
              className={styles.list}
              aria-label="Case studies"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.3 } }}
              exit={{ opacity: 0, y: 12, transition: { duration: 0.22, ease: EASE.in } }}
            >
              {visible.map((project, position) => (
                <li key={project.slug}>
                  <CaseStudyCard
                    project={project}
                    index={PROJECTS.indexOf(project) + 1}
                    reversed={position % 2 === 1}
                  />
                </li>
              ))}
            </m.ul>
          </AnimatePresence>
        )}
      </Container>
    </>
  )
}
