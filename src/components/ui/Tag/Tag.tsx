import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'
import styles from './Tag.module.css'

export interface TagProps {
  children: ReactNode
  /** `onLime` for use on lime surfaces, `onDark` for the dark page. */
  tone?: 'onLime' | 'onDark'
  className?: string
}

export function Tag({ children, tone = 'onLime', className }: TagProps) {
  return <span className={cn(styles.tag, styles[tone], className)}>{children}</span>
}
