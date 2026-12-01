import { m } from 'motion/react'
import { GridBackground } from '@/components/ui'
import { SITE } from '@/constants/site'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { EASE } from '../../constants'
import { useSplashSequence } from '../../hooks/useSplashSequence'
import { Monogram } from '../Monogram'
import { RoleList } from '../RoleList'
import { Signature } from '../Signature'
import { SkipIntro } from '../SkipIntro'
import { SplashProgress } from '../SplashProgress'
import styles from './SplashScreen.module.css'

export interface SplashScreenProps {
  onComplete: () => void
}

/** Content lifts and softens away first… */
const contentExit = {
  opacity: 0,
  y: -36,
  filter: 'blur(10px)',
  transition: { duration: 0.45, ease: EASE.in },
}

/**
 * Intro: roles appear, the signature is "written" as the bar fills, an underline flourish
 * signs it off, then the whole panel lifts like a curtain to reveal the page beneath.
 */
export function SplashScreen({ onComplete }: SplashScreenProps) {
  const { progress, phase, status, showFirstName, showLastName, skip } = useSplashSequence(onComplete)
  useLockBodyScroll()
  const litDots = Number(showFirstName) + Number(showLastName)

  return (
    <m.div
      className={styles.root}
      aria-busy={phase === 'loading'}
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      // …then the panel lifts like a curtain to reveal the page underneath.
      exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 1, ease: EASE.inOut, delay: 0.3 } }}
    >
      {/* Ambient layers: lighting, blueprint grid, vignette, film grain */}
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.glowWarm} aria-hidden="true" />
      <GridBackground cellSize={56} />
      <div className={styles.vignette} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />

      <m.header className={styles.roles} exit={contentExit}>
        <RoleList roles={SITE.roles} litDots={litDots} />
      </m.header>

      <m.div className={styles.stage} exit={{ ...contentExit, scale: 1.04 }}>
        <Monogram text={SITE.monogram} className={styles.monogram} />
        <Signature
          className={styles.signature}
          firstName={SITE.ownerFirstName}
          lastName={SITE.ownerLastName}
          showFirstName={showFirstName}
          showLastName={showLastName}
          signed={phase === 'complete'}
        />
      </m.div>

      <m.div className={styles.progress} exit={contentExit}>
        <SplashProgress progress={progress} status={status} />
      </m.div>

      <m.div className={styles.skip} exit={{ opacity: 0, transition: { duration: 0.2 } }}>
        <SkipIntro onSkip={skip} />
      </m.div>
    </m.div>
  )
}
