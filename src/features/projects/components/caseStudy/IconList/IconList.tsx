import type { ComponentType, CSSProperties } from 'react'
import { AlertMarkIcon, BoltIcon, CashIcon, CheckCircleIcon, type IconProps } from '@/components/ui'
import { cn } from '@/utils/cn'
import type { ListIcon } from '../../../caseStudyTypes'
import styles from './IconList.module.css'

const ICONS: Record<ListIcon, ComponentType<IconProps>> = {
  check: CheckCircleIcon,
  bolt: BoltIcon,
  alert: AlertMarkIcon,
  cash: CashIcon,
}

export interface IconListProps {
  items: readonly string[]
  icon: ListIcon
  columns?: 1 | 2
  size?: 'md' | 'sm'
  /** Reveal delay (ms) for the first item; the rest stagger. */
  delay?: number
}

export function IconList({ items, icon, columns = 1, size = 'md', delay = 200 }: IconListProps) {
  const Icon = ICONS[icon]

  return (
    <ul className={cn(styles.list, columns === 2 && styles.two, styles[size])}>
      {items.map((item, index) => {
        const d = delay + index * 65
        return (
          <li key={item} className={styles.item} data-reveal="up" style={{ '--d': `${d}ms` } as CSSProperties}>
            <span className={styles.icon} data-reveal="pop" style={{ '--d': `${d + 120}ms` } as CSSProperties}>
              <Icon size="100%" />
            </span>
            {item}
          </li>
        )
      })}
    </ul>
  )
}
