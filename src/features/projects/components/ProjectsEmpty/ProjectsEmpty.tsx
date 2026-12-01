import { FolderOpen } from 'lucide-react'
import { m } from 'motion/react'
import { PillLink, SpotlightCard } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import { lift } from '@/utils/motion'
import { PROJECTS_COPY } from '../../constants'
import styles from './ProjectsEmpty.module.css'

/** Shown when there are no projects (or none match the active filter). */
export function ProjectsEmpty() {
  return (
    <m.div initial="hidden" animate="visible" variants={lift}>
      <SpotlightCard className={styles.card}>
        <span className={styles.icon} aria-hidden="true">
          <FolderOpen size={22} strokeWidth={1.5} />
        </span>
        <h2 className={styles.title}>{PROJECTS_COPY.empty.title}</h2>
        <p className={styles.text}>{PROJECTS_COPY.empty.text}</p>
        <PillLink to={ROUTES.testimonials} variant="glass">
          Client testimonials
        </PillLink>
      </SpotlightCard>
    </m.div>
  )
}
