import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/utils/cn'
import { EASE_OUT_EXPO } from '../../motion'
import styles from './RotatingText.module.css'

export interface RotatingTextProps {
  items: readonly string[]
  /** Starts cycling only once true (e.g. after the intro has played). */
  active?: boolean
  /** Time each phrase stays on screen, in ms. */
  interval?: number
  className?: string
}

const rise = {
  initial: { y: '105%', opacity: 0, filter: 'blur(6px)' },
  animate: { y: '0%', opacity: 1, filter: 'blur(0px)' },
  exit: { y: '-105%', opacity: 0, filter: 'blur(6px)' },
}

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
}

/**
 * Cycles through phrases in place: each one rises into a clipped line while the
 * previous one rises out. Every phrase is also rendered invisibly in the same grid
 * cell, so the line is always as tall/wide as the longest phrase and nothing below
 * it jumps when a long phrase wraps.
 */
export function RotatingText({ items, active = true, interval = 2600, className }: RotatingTextProps) {
  const reduceMotion = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!active || items.length < 2) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % items.length), interval)
    return () => window.clearInterval(id)
  }, [active, items.length, interval])

  const variants = reduceMotion ? fade : rise

  return (
    <span className={cn(styles.root, className)}>
      {/* Screen readers get the full list once, not a live-changing word. */}
      <span className="visually-hidden">{items.join(', ')}</span>

      {items.map((item) => (
        <span key={item} className={styles.sizer} aria-hidden="true">
          {item}
        </span>
      ))}

      <span className={styles.window} aria-hidden="true">
        <AnimatePresence initial={false}>
          <m.span
            key={items[index]}
            className={styles.item}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: reduceMotion ? 0.4 : 0.9, ease: EASE_OUT_EXPO }}
          >
            {items[index]}
          </m.span>
        </AnimatePresence>
      </span>
    </span>
  )
}
