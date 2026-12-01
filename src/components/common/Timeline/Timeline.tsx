import type { CSSProperties, ReactNode } from 'react'
import { RichText } from '@/components/ui'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'
import styles from './Timeline.module.css'

export type TimelineAccent = 'lime' | 'ember' | 'lavender' | 'sage' | 'grey'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/* --- Group: sticky heading on the left, entries on the right ------------- */

export interface TimelineGroupProps {
  title: string
  description?: string
  children: ReactNode
  /** Smaller, lighter heading (e.g. long titles). */
  titleStyle?: 'bold' | 'light'
}

export function TimelineGroup({ title, description, children, titleStyle = 'bold' }: TimelineGroupProps) {
  const { ref, revealed } = useReveal<HTMLElement>(0.1)

  return (
    <section ref={ref} className={cn(styles.group, revealed && 'is-revealed')}>
      <header className={styles.aside}>
        <span className={styles.asideBar} data-reveal="draw" aria-hidden="true" />
        <h2 className={cn(styles.asideTitle, titleStyle === 'light' && styles.light)}>
          <span className="mask">
            <span data-reveal="rise" style={delay(100)}>
              {title}
            </span>
          </span>
        </h2>
        {description && (
          <p className={styles.asideText} data-reveal="fade" style={delay(300)}>
            {description}
          </p>
        )}
      </header>
      <div className={styles.entries}>{children}</div>
    </section>
  )
}

/* --- Entry: coloured rail that draws down, header row, body -------------- */

export interface TimelineEntryProps {
  accent: TimelineAccent
  title: ReactNode
  /** Coloured uppercase line under the title (role). */
  subtitle?: string
  /** Right-aligned content in the header row (dates, stars, badge). */
  aside?: ReactNode
  children?: ReactNode
  /** Render-prop alternative that receives the revealed state (for count-ups). */
  render?: (revealed: boolean) => ReactNode
  titleTone?: 'white' | 'accent'
}

export function TimelineEntry({ accent, title, subtitle, aside, children, render, titleTone = 'white' }: TimelineEntryProps) {
  const { ref, revealed } = useReveal<HTMLElement>(0.2)

  return (
    <article ref={ref} className={cn(styles.entry, styles[accent], revealed && 'is-revealed')}>
      <span className={styles.rail} data-reveal="draw-y" aria-hidden="true" />
      <div className={styles.body}>
        <header className={styles.head}>
          <div>
            <h3 className={cn(styles.title, titleTone === 'accent' && styles.titleAccent)} data-reveal="up" style={delay(120)}>
              {title}
            </h3>
            {subtitle && (
              <p className={styles.subtitle} data-reveal="up" style={delay(200)}>
                {subtitle}
              </p>
            )}
          </div>
          {aside && (
            <div className={styles.headAside} data-reveal="fade" style={delay(250)}>
              {aside}
            </div>
          )}
        </header>
        {children}
        {render?.(revealed)}
      </div>
    </article>
  )
}

/* --- Dash list: lime dashes, supports **bold** --------------------------- */

export function DashList({ items, startDelay = 280 }: { items: readonly string[]; startDelay?: number }) {
  return (
    <ul className={styles.dashList}>
      {items.map((item, index) => (
        <li key={item} data-reveal="up" style={delay(startDelay + index * 70)}>
          <RichText text={item} />
        </li>
      ))}
    </ul>
  )
}

/** Thin divider inside an entry that draws across. */
export function EntryDivider({ at = 400 }: { at?: number }) {
  return <hr className={styles.divider} data-reveal="draw" style={delay(at)} />
}
