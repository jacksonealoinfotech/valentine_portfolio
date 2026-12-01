import type { CSSProperties } from 'react'
import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { m } from 'motion/react'
import { Link } from 'react-router'
import { Media, SpotlightCard } from '@/components/ui'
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
  /** 1-based position, shown as "01". */
  index?: number
  /** Puts the media on the left (used to alternate rows). */
  reversed?: boolean
}

const textItem = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE.outExpo } },
}

/**
 * Case-study card: glass surface with a text column and a media column.
 * On entering the viewport the card lifts in, text staggers up, and media
 * curtains open (CSS). Media drifts with scroll where supported.
 */
export function CaseStudyCard({ project, index, reversed = false }: CaseStudyCardProps) {
  const { isIntroComplete } = useIntro()
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 })
  const shown = inView && isIntroComplete
  const { label, summary, media } = project.caseStudy
  const layout = media.length > 1 ? 'tiles' : 'banner'
  const cta = CTA_LABEL[project.detail]

  return (
    <m.div
      ref={ref}
      className={styles.shell}
      initial={{ opacity: 0, y: 64, scale: 0.98 }}
      animate={shown ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: 1.1, ease: EASE.outExpo }}
    >
      <Link to={projectHref(project)} aria-label={`${project.title} — ${cta.toLowerCase()}`} className={styles.link}>
        <SpotlightCard className={cn(styles.card, reversed && styles.reversed, shown && styles.inView)}>
          <m.div
            className={styles.text}
            initial="hidden"
            animate={shown ? 'visible' : 'hidden'}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }}
          >
            <m.p className={styles.topline} variants={textItem}>
              {index !== undefined && (
                <span className={styles.index} aria-hidden="true">
                  {String(index).padStart(2, '0')}
                </span>
              )}
              {label && <span className={styles.label}>{label}</span>}
            </m.p>

            <m.h2 className={styles.title} variants={textItem}>
              {project.title}
            </m.h2>

            {summary && (
              <m.p className={styles.summary} variants={textItem}>
                {summary}
              </m.p>
            )}

            {project.tags.length > 0 && (
              <m.ul className={styles.tags} aria-label="Disciplines" variants={textItem}>
                {project.tags.map((tag) => (
                  <li key={tag} className={styles.tag}>
                    {tag}
                  </li>
                ))}
              </m.ul>
            )}

            <m.div className={styles.footer} variants={textItem}>
              <span className={styles.period}>
                <CalendarDays size={14} strokeWidth={1.75} aria-hidden="true" />
                {project.period}
              </span>
              <span className={styles.cta} aria-hidden="true">
                {cta}
                <span className={styles.ctaIcon}>
                  <ArrowUpRight size={16} strokeWidth={2} />
                </span>
              </span>
            </m.div>
          </m.div>

          {media.length > 0 && (
            <div className={cn(styles.media, styles[layout])}>
              {media.map((item, i) => (
                <div key={item.alt} className={styles.frame} style={{ '--i': i } as CSSProperties}>
                  <div className={styles.parallax}>
                    <div className={styles.zoom}>
                      <Media src={item.src} alt={item.alt} tone={item.tone} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </SpotlightCard>
      </Link>
    </m.div>
  )
}
