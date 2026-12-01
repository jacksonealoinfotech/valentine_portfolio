import { m } from 'motion/react'
import { GraduationCapIcon, SpotlightCard } from '@/components/ui'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'
import { fadeUp, pop, stagger } from '@/utils/motion'
import type { AboutContent } from '../../types'
import { SectionHeading } from '../SectionHeading'
import styles from './CompetenciesSection.module.css'

export interface CompetenciesSectionProps {
  competencies: AboutContent['competencies']
  tools: AboutContent['tools']
  education: AboutContent['education']
}

export function CompetenciesSection({ competencies, tools, education }: CompetenciesSectionProps) {
  const { ref, revealed } = useReveal<HTMLElement>(0.1)

  return (
    <m.section
      ref={ref}
      className={styles.section}
      aria-labelledby="competencies-title"
      initial="hidden"
      animate={revealed ? 'visible' : 'hidden'}
      variants={stagger(0.1)}
    >
      <div className={styles.grid}>
        <m.div variants={stagger(0.12)}>
          <SectionHeading id="competencies-title" eyebrow="Skills" title="Core Competencies" align="start" />

          {competencies.map((group) => (
            <m.div key={group.title} className={styles.group} variants={fadeUp}>
              <h3 className={styles.groupTitle}>
                {group.title}
                <span className={styles.count}>{group.items.length}</span>
              </h3>
              <ul className={styles.chips}>
                {group.items.map((item) => (
                  <li key={item} className={styles.chip}>
                    {item}
                  </li>
                ))}
              </ul>
            </m.div>
          ))}

          <m.div className={styles.group} variants={fadeUp}>
            <h3 className={styles.groupTitle}>
              Tools &amp; Tech
              <span className={styles.count}>{tools.length}</span>
            </h3>
            <m.ul className={styles.chips} variants={stagger(0.04, 0.2)}>
              {tools.map((tool) => (
                <m.li key={tool} className={cn(styles.chip, styles.tool)} variants={pop}>
                  {tool}
                </m.li>
              ))}
            </m.ul>
          </m.div>
        </m.div>

        <m.aside variants={fadeUp} aria-labelledby="education-title" className={styles.educationCell}>
          <SpotlightCard className={styles.education}>
            <div className={styles.educationHead}>
              <span className={styles.iconTile}>
                <GraduationCapIcon size={20} />
              </span>
              <h2 id="education-title" className={styles.educationTitle}>
                Education
              </h2>
            </div>

            <ol className={styles.courses}>
              {education.map((item) => (
                <li key={item.title} className={styles.course}>
                  <span className={cn(styles.node, item.current && styles.nodeCurrent)} aria-hidden="true" />
                  <div className={styles.courseHead}>
                    <h3 className={styles.courseTitle}>{item.title}</h3>
                    <span className={cn(styles.date, item.current && styles.dateCurrent)}>
                      {item.current && <span className={styles.pulse} aria-hidden="true" />}
                      {item.date}
                    </span>
                  </div>
                  {item.lines.map((line) => (
                    <p key={line} className={styles.courseLine}>
                      {line}
                    </p>
                  ))}
                </li>
              ))}
            </ol>
          </SpotlightCard>
        </m.aside>
      </div>
    </m.section>
  )
}
