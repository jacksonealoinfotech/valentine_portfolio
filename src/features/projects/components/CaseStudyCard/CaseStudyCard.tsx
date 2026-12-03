import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { m } from 'motion/react'
import { Link } from 'react-router'
import { Media } from '@/components/ui'
import { useIntro } from '@/contexts'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/utils/cn'
import { EASE } from '@/utils/motion'
import { CTA_LABEL } from '../../constants'
import { projectHref } from '../../data/projects'
import type { Project } from '../../types'
import styles from './CaseStudyCard.module.css'

export interface CaseStudyCardProps {
  project: Project
}

const textItem = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE.outExpo } },
}

/**
 * Case-study card: a lime panel with the label, title and an arrow on top and the
 * cover below — one wide banner, or a row of tiles when there are several images.
 * On entering the viewport the card lifts in, text staggers up, and media curtains open (CSS).
 */
export function CaseStudyCard({ project }: CaseStudyCardProps) {
  const { isIntroComplete } = useIntro()
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 })
  const shown = inView && isIntroComplete
  const { label, summary, media } = project.caseStudy
  const layout = media.length > 1 ? 'tiles' : 'banner'
  const cta = CTA_LABEL[project.detail]

  return (
    <m.div
      ref={ref}
      initial={{ opacity: 0, y: 64, scale: 0.98 }}
      animate={shown ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: 1.1, ease: EASE.outExpo }}
    >
      <Link
        to={projectHref(project)}
        aria-label={`${project.title} — ${cta.toLowerCase()}`}
        className={cn(styles.card, shown && styles.inView)}
      >
        <m.div
          className={styles.head}
          initial="hidden"
          animate={shown ? 'visible' : 'hidden'}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }}
        >
          <div className={styles.text}>
            {label && (
              <m.p className={styles.label} variants={textItem}>
                {label}
              </m.p>
            )}
            <m.h2 className={styles.title} variants={textItem}>
              {project.title}
            </m.h2>
            {summary && (
              <m.p className={styles.summary} variants={textItem}>
                {summary}
              </m.p>
            )}
          </div>

          <m.span className={styles.arrow} variants={textItem} aria-hidden="true">
            <ArrowUpRight strokeWidth={2.75} />
          </m.span>
        </m.div>

        {media.length > 0 && (
          <div className={cn(styles.media, styles[layout])}>
            {media.map((item, i) => (
              <div key={item.alt} className={styles.frame} style={{ '--i': i } as CSSProperties}>
                <div className={styles.zoom}>
                  <Media src={item.src} alt={item.alt} tone={item.tone} />
                </div>
              </div>
            ))}
          </div>
        )}
      </Link>
    </m.div>
  )
}
