import { CalendarDays, Clock3, Shapes, UserRound, Wrench, type LucideIcon } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Media } from '@/components/ui'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'
import type { CaseStudy } from '../../../caseStudyTypes'
import styles from './CaseStudyHero.module.css'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/** Icon per meta label; unknown labels simply render without one. */
const META_ICON: Record<string, LucideIcon> = {
  role: UserRound,
  duration: Clock3,
  year: CalendarDays,
  category: Shapes,
  tools: Wrench,
}

export function CaseStudyHero({ study }: { study: CaseStudy }) {
  const { ref, revealed } = useReveal<HTMLElement>(0.05)
  const { hero } = study

  return (
    <header ref={ref} className={cn(styles.hero, revealed && 'is-revealed')}>
      <div className={styles.top}>
        <div>
          <p className={styles.eyebrow} data-reveal="fade">
            <span className={styles.eyebrowDot} aria-hidden="true" />
            {study.eyebrow}
          </p>
          <h1 className={cn(styles.title, styles[study.titleSize])}>
            {study.titleLines.map((line, index) => (
              <span key={line.text} className="mask">
                <span
                  data-reveal="rise"
                  className={cn(line.accent && styles.accent)}
                  style={delay(120 + index * 110)}
                >
                  {line.text}
                </span>
              </span>
            ))}
          </h1>
        </div>

        {hero.style === 'framed' ? (
          <figure className={styles.framed}>
            <span className={styles.edge} data-reveal="draw-y" style={delay(250)} aria-hidden="true" />
            <div className={styles.frame} data-reveal="wipe" style={delay(380)}>
              <div className={styles.zoom}>
                <Media src={hero.src} alt={hero.alt} tone={hero.tone} />
              </div>
            </div>
          </figure>
        ) : (
          <figure className={styles.bracketed}>
            <span className={styles.bracket} data-reveal="draw-y" style={delay(250)} aria-hidden="true" />
            <div className={styles.logo} data-reveal="fade" style={delay(500)}>
              <Media src={hero.src} alt={hero.alt} tone={hero.tone} />
            </div>
          </figure>
        )}
      </div>

      <dl className={styles.meta} data-reveal="up" style={delay(450)}>
        {study.meta.map((entry, index) => {
          const Icon = META_ICON[entry.label.toLowerCase()]
          return (
          <div key={entry.label} className={styles.metaItem} data-reveal="up" style={delay(600 + index * 90)}>
            <dt className={styles.metaLabel}>
              {Icon && <Icon size={14} strokeWidth={1.75} aria-hidden="true" />}
              {entry.label}
            </dt>
            <dd className={styles.metaValue}>
              <ul className={cn(styles.metaList, entry.columns === 2 && styles.twoCol)}>
                {entry.items.map((item) => (
                  <li key={item}>{entry.dashed ? `- ${item}` : item}</li>
                ))}
              </ul>
            </dd>
          </div>
          )
        })}
      </dl>
    </header>
  )
}
