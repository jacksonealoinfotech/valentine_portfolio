import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/utils/cn'
import styles from './SpotlightCard.module.css'

export type SpotlightTone = 'lime' | 'ember' | 'lavender'

export interface SpotlightCardProps {
  children: ReactNode
  tone?: SpotlightTone
  /** `raised` = frosted glass surface, `flat` = barely-there surface for nested use. */
  surface?: 'raised' | 'flat'
  className?: string
}

/**
 * Premium surface: frosted glass with a soft light that follows the pointer and lights up
 * the border nearest to it. Purely decorative — content and semantics come from children.
 */
export function SpotlightCard({ children, tone = 'lime', surface = 'raised', className }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      el.style.setProperty('--my', `${event.clientY - rect.top}px`)
    }
    el.addEventListener('pointermove', onMove)
    return () => el.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <div ref={ref} className={cn(styles.card, styles[tone], styles[surface], className)}>
      {children}
    </div>
  )
}
