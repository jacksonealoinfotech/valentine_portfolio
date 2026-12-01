import { AnimatePresence, m } from 'motion/react'
import { ProgressBar } from '@/components/ui'
import { EASE } from '../../constants'
import styles from './SplashProgress.module.css'

export interface SplashProgressProps {
  progress: number
  status: string
}

/** Glass capsule: status line that crossfades between steps, tabular percentage, and the bar. */
export function SplashProgress({ progress, status }: SplashProgressProps) {
  const pct = Math.round(progress)

  return (
    <m.div
      className={styles.capsule}
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: EASE.outExpo, delay: 0.35 }}
    >
      <div className={styles.meta}>
        <output className={styles.statusSlot}>
          <AnimatePresence mode="wait" initial={false}>
            <m.span
              key={status}
              className={styles.status}
              initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
              transition={{ duration: 0.35, ease: EASE.outExpo }}
            >
              {status}
            </m.span>
          </AnimatePresence>
        </output>
        <span className={styles.percent} aria-hidden="true">
          {String(pct).padStart(3, '0')}
          <span className={styles.unit}>%</span>
        </span>
      </div>
      <ProgressBar value={progress} label="Loading portfolio" />
    </m.div>
  )
}
