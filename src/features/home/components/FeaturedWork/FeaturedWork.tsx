import { useRef } from 'react'
import { m, useInView } from 'motion/react'
import { Container, PillLink } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import { useIntro } from '@/contexts'
import { FEATURED_WORK, HOME_COPY } from '../../constants'
import { fadeUp, stagger } from '../../motion'
import { WorkStack } from '../WorkStack'
import styles from './FeaturedWork.module.css'

const { eyebrow, title, description } = HOME_COPY.work

export function FeaturedWork() {
  const headerRef = useRef<HTMLDivElement>(null)
  const { isIntroComplete } = useIntro()
  const inView = useInView(headerRef, { once: true, margin: '0px 0px -15% 0px' })

  return (
    <section id="selected-work" className={styles.section} aria-labelledby="featured-work-title">
      <Container size="content">
        <m.div
          ref={headerRef}
          className={styles.header}
          initial="hidden"
          animate={inView && isIntroComplete ? 'show' : 'hidden'}
          variants={stagger(0.08)}
        >
          <div className={styles.heading}>
            <m.p className={styles.eyebrow} variants={fadeUp}>
              <span className={styles.eyebrowLine} aria-hidden="true" />
              {eyebrow}
              <span className={styles.count}>{String(FEATURED_WORK.length).padStart(2, '0')}</span>
            </m.p>
            <m.h2 id="featured-work-title" className={styles.title} variants={fadeUp}>
              {title}
            </m.h2>
          </div>
          <m.div className={styles.aside} variants={fadeUp}>
            <p className={styles.description}>{description}</p>
            <PillLink to={ROUTES.projects}>All projects</PillLink>
          </m.div>
        </m.div>

        <WorkStack items={FEATURED_WORK} label="Selected work" />
      </Container>
    </section>
  )
}
