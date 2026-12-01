import { useCallback, useRef, type PointerEvent } from 'react'

/**
 * Subtle 3D tilt that follows the pointer. Spread the returned handlers on an element
 * and use the CSS vars --tilt-x / --tilt-y (deg) and --glare-x / --glare-y (%) in its styles.
 */
export function useTilt<T extends HTMLElement>(maxDeg = 6) {
  const ref = useRef<T>(null)

  const onPointerMove = useCallback(
    (event: PointerEvent<T>) => {
      const el = ref.current
      if (!el || event.pointerType !== 'mouse') return
      const rect = el.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = (event.clientY - rect.top) / rect.height
      el.style.setProperty('--tilt-x', `${(0.5 - y) * maxDeg}deg`)
      el.style.setProperty('--tilt-y', `${(x - 0.5) * maxDeg}deg`)
      el.style.setProperty('--glare-x', `${x * 100}%`)
      el.style.setProperty('--glare-y', `${y * 100}%`)
    },
    [maxDeg],
  )

  const onPointerLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--tilt-x', '0deg')
    el.style.setProperty('--tilt-y', '0deg')
  }, [])

  return { ref, onPointerMove, onPointerLeave }
}
