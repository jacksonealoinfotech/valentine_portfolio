import { useEffect, useRef, useState } from 'react'
import { clamp, easeInOutCubic } from '@/utils/math'

interface Options {
  durationMs: number
  /** When false, progress idles at `waitingCap` until it flips to true. */
  isReady: boolean
  waitingCap: number
}

/**
 * Perceived-progress driver: time-based eased fill that can't reach 100%
 * until the real work (`isReady`) is done.
 */
export function useLoadingProgress({ durationMs, isReady, waitingCap }: Options): number {
  const [progress, setProgress] = useState(0)
  const readyRef = useRef(isReady)

  useEffect(() => {
    readyRef.current = isReady
  }, [isReady])

  useEffect(() => {
    let frame = 0
    let start: number | null = null

    const tick = (now: number) => {
      start ??= now
      const t = clamp((now - start) / durationMs, 0, 1)
      const target = easeInOutCubic(t) * 100
      const value = readyRef.current ? target : Math.min(target, waitingCap)
      setProgress(value)
      if (!(readyRef.current && t >= 1)) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [durationMs, waitingCap])

  return progress
}
