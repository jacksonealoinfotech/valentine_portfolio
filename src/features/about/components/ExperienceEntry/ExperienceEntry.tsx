import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { DashList, TimelineEntry } from '@/components/common'
import { AnimatedStat, ArrowUpRightIcon } from '@/components/ui'
import { cn } from '@/utils/cn'
import type { Experience } from '../../types'
import { PeriodBadge } from '../PeriodBadge'
import styles from './ExperienceEntry.module.css'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function ExperienceEntry({ experience }: { experience: Experience }) {
  const { summary, bullets, skills, deliverables, metrics, highlight, link } = experience
  const hasStats = Boolean(metrics?.length || highlight || link)

  return (
    <TimelineEntry
      accent={experience.accent}
      title={`${experience.index}. ${experience.title}`}
      subtitle={experience.role}
      aside={<PeriodBadge period={experience.period} />}
      render={(revealed) => (
        <>
          {summary && (
            <p className={styles.summary} data-reveal="up" style={delay(260)}>
              {summary}
            </p>
          )}
          {bullets && <DashList items={bullets} startDelay={summary ? 340 : 280} />}

          {skills && (
            <ul className={styles.skills} aria-label="Skills applied">
              {skills.map((skill, index) => (
                <li key={skill} className={styles.skill} data-reveal="pop" style={delay(260 + index * 35)}>
                  {skill}
                </li>
              ))}
            </ul>
          )}
          {deliverables && (
            <div className={styles.deliverables} data-reveal="up" style={delay(520)}>
              <p className={styles.deliverablesLabel}>Deliverables</p>
              <p className={styles.accentText}>{deliverables.join('  ·  ')}</p>
            </div>
          )}

          {hasStats && (
            <div className={styles.stats}>
              {metrics?.map((metric, index) => (
                <div key={metric.label} className={styles.tile} data-reveal="up" style={delay(560 + index * 110)}>
                  <AnimatedStat value={metric.value} active={revealed} className={styles.metricValue} />
                  <p className={styles.metricLabel}>{metric.label}</p>
                </div>
              ))}
              {highlight && (
                <div className={cn(styles.tile, styles.tileWide)} data-reveal="up" style={delay(560)}>
                  <AnimatedStat value={highlight.value} active={revealed} className={styles.metricValue} />
                  <p className={styles.highlightLabel}>{highlight.label}</p>
                </div>
              )}
              {link && (
                <Link to={link.to} className={styles.link} data-reveal="up" style={delay(800)}>
                  {link.label}
                  <ArrowUpRightIcon size={16} strokeWidth={2} className={styles.linkIcon} />
                </Link>
              )}
            </div>
          )}
        </>
      )}
    />
  )
}
