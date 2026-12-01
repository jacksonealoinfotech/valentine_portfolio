import { m } from 'motion/react'
import { useEffect } from 'react'
import { ArrowRightIcon } from '@/components/ui'
import { EASE, SPLASH_CONFIG } from '../../constants'
import styles from './SkipIntro.module.css'

/** Quiet "Skip intro" control (also bound to the Escape key) for returning visitors. */
export function SkipIntro({ onSkip }: { onSkip: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onSkip()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onSkip])

  return (
    <m.button
      type="button"
      className={styles.skip}
      onClick={onSkip}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE.outExpo, delay: SPLASH_CONFIG.skipVisibleAfterMs / 1000 }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
    >
      Skip intro
      <span className={styles.icon}>
        <ArrowRightIcon size={14} strokeWidth={2} />
      </span>
      <kbd className={styles.kbd}>Esc</kbd>
    </m.button>
  )
}
