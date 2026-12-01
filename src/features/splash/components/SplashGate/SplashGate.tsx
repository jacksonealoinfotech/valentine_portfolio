import { AnimatePresence } from 'motion/react'
import { useIntro } from '@/contexts'
import { SplashScreen } from '../SplashScreen'

/**
 * Shows the splash once per page load. When the intro completes the splash is removed and
 * AnimatePresence plays its exit (curtain lift) while the page beneath starts its own entrance.
 */
export function SplashGate() {
  const { isIntroComplete, completeIntro } = useIntro()

  return <AnimatePresence>{!isIntroComplete && <SplashScreen key="splash" onComplete={completeIntro} />}</AnimatePresence>
}
