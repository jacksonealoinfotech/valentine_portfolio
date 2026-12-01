import { m, useScroll, useSpring } from 'motion/react'
import styles from './ScrollProgress.module.css'

/** Thin lime reading-progress bar pinned to the top of the viewport. Decorative. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

  return <m.div aria-hidden="true" className={styles.bar} style={{ scaleX }} />
}
