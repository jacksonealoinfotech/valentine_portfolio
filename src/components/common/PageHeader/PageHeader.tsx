import type { ReactNode } from 'react'
import { Container } from '@/components/ui'
import styles from './PageHeader.module.css'

export interface PageHeaderProps {
  title: string
  eyebrow?: string
  description?: string
  /** Actions / extra content under the description. */
  children?: ReactNode
}

/** Standard top-of-page heading block for inner pages. */
export function PageHeader({ title, eyebrow, description, children }: PageHeaderProps) {
  return (
    <Container as="header" className={styles.header}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h1 className={styles.title}>{title}</h1>
      {description && <p className={styles.description}>{description}</p>}
      {children && <div className={styles.extra}>{children}</div>}
    </Container>
  )
}
