import type { ReactNode } from 'react'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'
import styles from './CaseSection.module.css'
import { useSectionNumber } from './SectionIndexContext'

export interface CaseSectionProps {
  id: string
  title: string
  children: ReactNode
  className?: string
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Titled case-study section with a "03 / 11" marker. Children use data-reveal and animate in view. */
export function CaseSection({ id, title, children, className }: CaseSectionProps) {
  const { ref, revealed } = useReveal<HTMLElement>(0.12)
  const position = useSectionNumber(id)
  const titleId = `${id}-title`

  return (
    <section
      id={id}
      ref={ref}
      aria-labelledby={titleId}
      className={cn(styles.section, revealed && 'is-revealed', className)}
    >
      <div className={styles.head}>
        <h2 id={titleId} className={styles.title}>
          <span className="mask">
            <span data-reveal="rise">{title}</span>
          </span>
        </h2>
        {position && (
          <span className={styles.number} data-reveal="fade" style={{ ['--d' as string]: '200ms' }} aria-hidden="true">
            <span className={styles.current}>{pad(position.number)}</span>
            <span className={styles.slash}>/</span>
            {pad(position.total)}
          </span>
        )}
      </div>
      <span className={styles.rule} data-reveal="draw" aria-hidden="true" />
      <div className={styles.body}>{children}</div>
    </section>
  )
}
