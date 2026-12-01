import { useCallback, useEffect, useRef } from 'react'
import { useFontsReady } from '@/hooks/useFontsReady'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { SPLASH_CONFIG } from '../constants'
import { useLoadingProgress } from './useLoadingProgress'

export type SplashPhase = 'loading' | 'complete'

/**
 * Owns all splash state; components below it are purely presentational.
 * Calls `onComplete` after the finished state has been held briefly — the exit
 * animation itself is handled by <AnimatePresence> in SplashGate.
 */
export function useSplashSequence(onComplete: () => void) {
  const reducedMotion = usePrefersReducedMotion()
  const fontsReady = useFontsReady(SPLASH_CONFIG.criticalFonts)

  const progress = useLoadingProgress({
    durationMs: reducedMotion ? SPLASH_CONFIG.reducedMotionDurationMs : SPLASH_CONFIG.durationMs,
    isReady: fontsReady,
    waitingCap: SPLASH_CONFIG.waitingCap,
  })

  const onCompleteRef = useRef(onComplete)
  useEffect(() => {
    onCompleteRef.current = onComplete
  })

  const isDone = progress >= 100

  useEffect(() => {
    if (!isDone) return
    const timer = window.setTimeout(() => onCompleteRef.current(), reducedMotion ? 200 : SPLASH_CONFIG.holdMs)
    return () => window.clearTimeout(timer)
  }, [isDone, reducedMotion])

  /** Leave immediately (Skip button / Escape key). */
  const skip = useCallback(() => onCompleteRef.current(), [])

  const status = SPLASH_CONFIG.status.findLast((step) => progress >= step.at)?.label ?? SPLASH_CONFIG.status[0].label

  return {
    progress,
    phase: (isDone ? 'complete' : 'loading') as SplashPhase,
    status,
    showFirstName: progress >= SPLASH_CONFIG.revealAt.firstName,
    showLastName: progress >= SPLASH_CONFIG.revealAt.lastName,
    skip,
  }
}
