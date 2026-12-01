import { Link } from 'react-router'
import { ArrowUpRightIcon, Tag } from '@/components/ui'
import styles from './ProjectCard.module.css'

export interface ProjectCardProps {
  title: string
  to: string
  meta?: string
  tags?: readonly string[]
  headingLevel?: 'h2' | 'h3'
  /** 1-based position, shown as "01" before the meta line. */
  index?: number
}

/** Large lime card linking to a project (or any work item). Whole card is the link. */
export function ProjectCard({ title, to, meta, tags = [], headingLevel: Heading = 'h3', index }: ProjectCardProps) {
  return (
    <Link to={to} className={styles.card}>
      <div className={styles.body}>
        {(meta || index !== undefined) && (
          <p className={styles.meta}>
            {index !== undefined && (
              <span className={styles.index} aria-hidden="true">
                {String(index).padStart(2, '0')}
              </span>
            )}
            {meta}
          </p>
        )}
        <Heading className={styles.title}>{title}</Heading>
        {tags.length > 0 && (
          <ul className={styles.tags} aria-label="Disciplines">
            {tags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
        )}
      </div>
      <ArrowUpRightIcon className={styles.arrow} size="100%" strokeWidth={4.25} />
    </Link>
  )
}
