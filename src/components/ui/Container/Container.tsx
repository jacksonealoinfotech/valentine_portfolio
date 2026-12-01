import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'
import styles from './Container.module.css'

export interface ContainerProps {
  children: ReactNode
  /** `page` = full site width, `content` = narrower column used by cards. */
  size?: 'page' | 'content'
  as?: 'div' | 'section' | 'header' | 'footer'
  className?: string
}

export function Container({ children, size = 'page', as: Tag = 'div', className }: ContainerProps) {
  return <Tag className={cn(styles.container, styles[size], className)}>{children}</Tag>
}
