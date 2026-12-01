import type { CSSProperties, ReactNode } from 'react'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/utils/cn'
import styles from './Reveal.module.css'

export interface RevealProps {
  children: ReactNode
  /** Extra gate, e.g. wait for the intro to finish. */
  when?: boolean
  /** Delay in ms once revealed. */
  delay?: number
  className?: string
}

/** Fades + lifts its children in the first time they scroll into view. */
export function Reveal({ children, when = true, delay = 0, className }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={cn(styles.reveal, inView && when && styles.visible, className)}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}
