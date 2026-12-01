import { m } from 'motion/react'
import { cn } from '@/utils/cn'
import { fadeUp, rise, stagger } from '@/utils/motion'
import styles from './SectionHeading.module.css'

export interface SectionHeadingProps {
  id: string
  eyebrow: string
  title: string
  subtitle?: string
  align?: 'center' | 'start'
}

/** Eyebrow chip + title rising from a mask + optional tracked subtitle. Animates with its motion parent. */
export function SectionHeading({ id, eyebrow, title, subtitle, align = 'center' }: SectionHeadingProps) {
  return (
    <m.div className={cn(styles.heading, styles[align])} variants={stagger(0.08)}>
      <m.p className={styles.eyebrow} variants={fadeUp}>
        <span className={styles.eyebrowDot} aria-hidden="true" />
        {eyebrow}
      </m.p>
      <h2 id={id} className={styles.title}>
        <span className="mask">
          <m.span className={styles.titleText} variants={rise}>
            {title}
          </m.span>
        </span>
      </h2>
      {subtitle && (
        <m.p className={styles.subtitle} variants={fadeUp}>
          {subtitle}
        </m.p>
      )}
    </m.div>
  )
}
