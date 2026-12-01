import { useState } from 'react'
import { cn } from '@/utils/cn'
import type { CollectionItem, GalleryCollection } from '../../types'
import { Lightbox } from '../Lightbox'
import styles from './CollectionGrid.module.css'
import { CollectionTile, type CollectionTileProps } from './CollectionTile'

export interface CollectionGridProps {
  items: readonly CollectionItem[]
  label: string
  parallax?: boolean
  numbered?: boolean
  layout?: GalleryCollection['layout']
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

/** Parses "1.5 / 1" (or "1.5") into width ÷ height. */
function ratioOf(ratio: string): number {
  const [w, h = 1] = ratio.split('/').map((part) => Number.parseFloat(part))
  return w > 0 && h > 0 ? w / h : 1
}

/**
 * Greedy masonry: each item goes into whichever column is currently shorter, so both columns
 * end at (almost) the same height. Heights are relative — every tile is one column wide.
 */
function splitColumns(items: readonly CollectionItem[]): [number[], number[]] {
  const columns: [number[], number[]] = [[], []]
  const heights = [0, 0]
  items.forEach((item, index) => {
    const target = heights[0] <= heights[1] ? 0 : 1
    columns[target].push(index)
    heights[target] += 1 / ratioOf(item.ratio)
  })
  return columns
}

/** Two-column artwork grid — paired rows (items may span both columns) or a balanced masonry. */
export function CollectionGrid({ items, label, parallax = false, numbered = false, layout = 'pairs' }: CollectionGridProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const tile = (index: number, side: CollectionTileProps['side'], masonry = false) => (
    <CollectionTile
      key={items[index].media.alt}
      item={items[index]}
      side={side}
      parallax={parallax}
      fill={masonry}
      order={masonry ? index : undefined}
      number={numbered ? index + 1 : undefined}
      onOpen={() => setOpenIndex(index)}
    />
  )

  let grid
  if (layout === 'masonry') {
    const [left, right] = splitColumns(items)
    grid = (
      <ul className={cn(styles.masonry, parallax && styles.drifting)} aria-label={label}>
        {/* Columns are presentation only; on phones they dissolve and tiles return to source order. */}
        <li className={styles.column} role="presentation">
          <ul className={styles.columnList} role="presentation">
            {left.map((index) => tile(index, 'left', true))}
          </ul>
        </li>
        <li className={styles.column} role="presentation">
          <ul className={styles.columnList} role="presentation">
            {right.map((index) => tile(index, 'right', true))}
          </ul>
        </li>
      </ul>
    )
  } else {
    const sides = assignSides(items)
    grid = (
      <ul className={cn(styles.grid, parallax && styles.drifting)} aria-label={label}>
        {items.map((_, index) => tile(index, sides[index]))}
      </ul>
    )
  }

  return (
    <>
      {grid}
      <Lightbox items={items.map((item) => item.media)} index={openIndex} onChange={setOpenIndex} />
    </>
  )
}
