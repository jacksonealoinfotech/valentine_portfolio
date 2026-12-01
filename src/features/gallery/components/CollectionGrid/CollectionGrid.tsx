import { useState } from 'react'
import { cn } from '@/utils/cn'
import type { CollectionItem } from '../../types'
import { Lightbox } from '../Lightbox'
import styles from './CollectionGrid.module.css'
import { CollectionTile, type CollectionTileProps } from './CollectionTile'

export interface CollectionGridProps {
  items: readonly CollectionItem[]
  label: string
  parallax?: boolean
  numbered?: boolean
}

/** Works out which column each item lands in; full-width items reset the row. */
function assignSides(items: readonly CollectionItem[]): CollectionTileProps['side'][] {
  let column = 0
  return items.map((item) => {
    if (item.span === 2) {
      column = 0
      return 'full'
    }
    const side = column === 0 ? 'left' : 'right'
    column = (column + 1) % 2
    return side
  })
}

/** Two-column artwork grid. Items can span both columns and align left/right within their column. */
export function CollectionGrid({ items, label, parallax = false, numbered = false }: CollectionGridProps) {
  const sides = assignSides(items)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <>
      <ul className={cn(styles.grid, parallax && styles.drifting)} aria-label={label}>
        {items.map((item, index) => (
          <CollectionTile
            key={item.media.alt}
            item={item}
            side={sides[index]}
            parallax={parallax}
            number={numbered ? index + 1 : undefined}
            onOpen={() => setOpenIndex(index)}
          />
        ))}
      </ul>
      <Lightbox items={items.map((item) => item.media)} index={openIndex} onChange={setOpenIndex} />
    </>
  )
}
