import type { CSSProperties } from 'react'
import { cn } from '@/utils/cn'
import styles from './GridBackground.module.css'

export interface GridBackgroundProps {
  /** `grid` = blueprint grid fading out radially, `squares` = full-height grid, `columns` = vertical lines only. */
  variant?: 'grid' | 'squares' | 'columns'
  /** Cell / column size in px */
  cellSize?: number
  className?: string
}

/** Decorative background lines that fade towards the edges. */
export function GridBackground({ variant = 'grid', cellSize = 56, className }: GridBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(styles.base, styles[variant], className)}
      style={{ '--cell': `${cellSize}px` } as CSSProperties}
    />
  )
}
