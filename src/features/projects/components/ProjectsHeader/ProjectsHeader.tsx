import type { ReactNode } from 'react'
import { m } from 'motion/react'
import { PillLink } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import { useIntro } from '@/contexts'
import { fadeUp, lift, rise, stagger } from '@/utils/motion'
import { PROJECTS_COPY } from '../../constants'
import styles from './ProjectsHeader.module.css'

export interface ProjectsHeaderProps {
  /** Total number of projects, shown next to the eyebrow. */
  count: number
  /** Toolbar row under the title (e.g. the filter). */
  toolbar?: ReactNode
}

export function ProjectsHeader({ count, toolbar }: ProjectsHeaderProps) {
  const { isIntroComplete } = useIntro()
  const state = isIntroComplete ? 'visible' : 'hidden'

  return (
    <m.header className={styles.header} initial="hidden" animate={state} variants={stagger(0.08, 0.05)}>
      <span className={styles.aura} aria-hidden="true" />

      <div className={styles.row}>
        <div className={styles.heading}>
          <m.p className={styles.eyebrow} variants={fadeUp}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            {PROJECTS_COPY.eyebrow}
            <span className={styles.count}>
              {String(count).padStart(2, '0')}
              <span className="visually-hidden"> projects</span>
            </span>
          </m.p>

          <h1 className={styles.title}>
            <span className="mask">
              <m.span className={styles.line} variants={rise}>
                {PROJECTS_COPY.title} <em className={styles.serif}>{PROJECTS_COPY.accent}</em>
              </m.span>
            </span>
          </h1>
        </div>

        <m.div className={styles.aside} variants={lift}>
          <p className={styles.intro}>{PROJECTS_COPY.intro}</p>
          <PillLink to={ROUTES.testimonials} variant="glass">
            Client testimonials
          </PillLink>
        </m.div>
      </div>

      <m.div className={styles.toolbar} variants={lift}>
        {toolbar}
        <span className={styles.divider} aria-hidden="true" />
      </m.div>
    </m.header>
  )
}
