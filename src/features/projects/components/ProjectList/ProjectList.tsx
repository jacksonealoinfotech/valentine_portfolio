import { Reveal } from '@/components/ui'
import { useIntro } from '@/contexts'
import { ProjectCard, type ProjectCardProps } from '../ProjectCard'
import styles from './ProjectList.module.css'

export interface ProjectListItem extends ProjectCardProps {
  id: string
}

export interface ProjectListProps {
  items: readonly ProjectListItem[]
  /** Accessible name for the list. */
  label: string
}

/** Vertical stack of project cards, each revealed as it scrolls into view. */
export function ProjectList({ items, label }: ProjectListProps) {
  const { isIntroComplete } = useIntro()

  if (items.length === 0) {
    return <p className={styles.empty}>No projects to show yet.</p>
  }

  return (
    <ul className={styles.list} aria-label={label}>
      {items.map(({ id, ...card }) => (
        <li key={id}>
          <Reveal when={isIntroComplete}>
            <ProjectCard {...card} />
          </Reveal>
        </li>
      ))}
    </ul>
  )
}
