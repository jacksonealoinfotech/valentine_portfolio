import { m } from 'motion/react'
import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { galleryCollectionPath } from '@/constants/routes'
import { cn } from '@/utils/cn'
import { EASE } from '@/utils/motion'
import styles from './CollectionNav.module.css'

export interface CollectionNavProps {
  items: readonly { id: string; title: string }[]
  active: string
}

type Pill = { x: number; width: number }

/**
 * Last pill position. Each collection is its own route (the page remounts on navigation),
 * so remembering it lets the new pill start where the old one was and slide across.
 */
let lastPill: Pill | null = null

/** Glass segmented switcher between collections; a lime pill slides to the active one. */
export function CollectionNav({ items, active }: CollectionNavProps) {
  const listRef = useRef<HTMLUListElement>(null)
  const [pill, setPill] = useState<Pill | null>(null)

  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    const measure = () => {
      const link = list.querySelector<HTMLElement>(`[data-collection="${active}"]`)
      if (!link) return
      const next = { x: link.offsetLeft, width: link.offsetWidth }
      setPill(next)
      lastPill = next
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    return () => observer.disconnect()
  }, [active])

  return (
    <nav aria-label="Collections" className={styles.nav}>
      <ul ref={listRef} className={styles.list}>
        {pill && (
          <m.span
            aria-hidden="true"
            className={styles.pill}
            initial={lastPill ?? false}
            animate={{ x: pill.x, width: pill.width }}
            transition={{ duration: 0.6, ease: EASE.outExpo }}
          />
        )}
        {items.map((item) => {
          const current = item.id === active
          return (
            <li key={item.id}>
              <Link
                to={galleryCollectionPath(item.id)}
                aria-current={current ? 'page' : undefined}
                data-collection={item.id}
                className={cn(styles.link, current && styles.current)}
              >
                {item.title}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
