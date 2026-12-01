import { useEffect, useState } from 'react'
import { easeInOutCubic } from '@/utils/math'

/** Animates a number from 0 → target once `active` becomes true. */
export function useCountUp(target: number, active: boolean, durationMs = 1600): number {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return
    let frame = 0
    let start: number | null = null
    const tick = (now: number) => {
      start ??= now
      const t = Math.min((now - start) / durationMs, 1)
      setValue(Math.round(easeInOutCubic(t) * target))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, active, durationMs])

  return value
}
