import type { ReactNode } from 'react'
import { m } from 'motion/react'
import { useReveal } from '@/hooks/useReveal'
import { fadeUp, stagger } from '@/utils/motion'
import styles from './SectionHeading.module.css'

export interface SectionHeadingProps {
  id: string
  eyebrow: string
  title: ReactNode
  /** Supporting copy shown opposite the title on wide screens. */
  aside?: ReactNode
}

/** Eyebrow + title (+ optional aside) that introduces a gallery section. */
export function SectionHeading({ id, eyebrow, title, aside }: SectionHeadingProps) {
  const { ref, revealed } = useReveal<HTMLDivElement>(0.4)

  return (
    <m.div
      ref={ref}
      className={styles.heading}
      initial="hidden"
      animate={revealed ? 'visible' : 'hidden'}
      variants={stagger(0.08)}
    >
      <div>
        <m.p className={styles.eyebrow} variants={fadeUp}>
          <span className={styles.bar} aria-hidden="true" />
          {eyebrow}
        </m.p>
        <m.h2 id={id} className={styles.title} variants={fadeUp}>
          {title}
        </m.h2>
      </div>
      {aside && (
        <m.p className={styles.aside} variants={fadeUp}>
          {aside}
        </m.p>
      )}
    </m.div>
  )
}
