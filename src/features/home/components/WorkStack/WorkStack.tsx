import type { CSSProperties } from 'react'
import { useRef } from 'react'
import { m, useInView, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useIntro } from '@/contexts'
import { ProjectCard, type ProjectListItem } from '@/features/projects'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/utils/cn'
import { fadeUp } from '../../motion'
import styles from './WorkStack.module.css'

export interface WorkStackProps {
  items: readonly ProjectListItem[]
  /** Accessible name for the list. */
  label: string
}

/**
 * Project cards that pin and stack like a deck as you scroll (desktop / tablet).
 * Cards underneath recede slightly so the active one reads as the top layer.
 * Falls back to a plain revealed list on small screens or with reduced motion.
 */
export function WorkStack({ items, label }: WorkStackProps) {
  const listRef = useRef<HTMLUListElement>(null)
  const reduceMotion = usePrefersReducedMotion()
  const isWide = useMediaQuery('(min-width: 768px)')
  const stacked = isWide && !reduceMotion

  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start start', 'end end'] })

  if (items.length === 0) {
    return <p className={styles.empty}>No projects to show yet.</p>
  }

  return (
    <ul ref={listRef} className={cn(styles.list, stacked && styles.stacked)} aria-label={label}>
      {items.map(({ id, ...card }, index) => (
        <StackItem
          key={id}
          card={card}
          index={index}
          total={items.length}
          progress={scrollYProgress}
          stacked={stacked}
        />
      ))}
    </ul>
  )
}

interface StackItemProps {
  card: Omit<ProjectListItem, 'id'>
  index: number
  total: number
  progress: MotionValue<number>
  stacked: boolean
}

function StackItem({ card, index, total, progress, stacked }: StackItemProps) {
  const ref = useRef<HTMLLIElement>(null)
  const { isIntroComplete } = useIntro()
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })

  // The deeper a card sits in the finished stack, the more it recedes.
  const depth = total - 1 - index
  const start = index / total
  const scale = useTransform(progress, [start, 1], [1, 1 - depth * 0.03])
  const shade = useTransform(progress, [start, 1], [0, Math.min(depth * 0.12, 0.45)])

  return (
    <li ref={ref} className={styles.item} style={{ '--i': index } as CSSProperties}>
      <m.div
        className={styles.layer}
        style={stacked ? { scale } : undefined}
        initial="hidden"
        animate={inView && isIntroComplete ? 'show' : 'hidden'}
        variants={fadeUp}
      >
        <ProjectCard {...card} index={index + 1} />
        {stacked && <m.span className={styles.shade} style={{ opacity: shade }} aria-hidden="true" />}
      </m.div>
    </li>
  )
}
