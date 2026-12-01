import { Expand } from 'lucide-react'
import { m, useScroll, useTransform } from 'motion/react'
import type { CSSProperties } from 'react'
import { Media } from '@/components/ui'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'
import type { CollectionItem } from '../../types'
import styles from './CollectionGrid.module.css'

const ALIGN = { start: 'flex-start', center: 'center', end: 'flex-end' } as const

/** Scroll drift per column (px): left column sinks a little, right column rises more. */
const DRIFT = { left: [30, -30], right: [90, -90], full: [0, 0] } as const

export interface CollectionTileProps {
  item: CollectionItem
  /** Which column the tile sits in — decides the reveal direction and drift speed. */
  side: 'left' | 'right' | 'full'
  /** Opens the viewer at this piece. */
  onOpen: () => void
  parallax?: boolean
  /** 1-based number shown before the caption, when the collection is sequenced. */
  number?: number
  /** Ignore the item's width/align and fill the column (masonry). */
  fill?: boolean
  /** Source position — restores reading order when masonry columns collapse on phones. */
  order?: number
}

/**
 * One artwork: slides in from its side and the image wipes up out of a zoom. Hover lifts it and
 * shows a "View" chip; click opens the viewer. Optionally drifts with scroll for depth.
 */
export function CollectionTile({ item, side, onOpen, parallax = false, number, fill = false, order }: CollectionTileProps) {
  const { ref, revealed } = useReveal<HTMLLIElement>(0.15)
  const reducedMotion = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const range = parallax && !reducedMotion ? DRIFT[side] : DRIFT.full
  const y = useTransform(scrollYProgress, [0, 1], [...range])
  const direction = side === 'full' ? 'up' : side

  return (
    <m.li
      ref={ref}
      className={cn(styles.cell, item.span === 2 && styles.full, revealed && 'is-revealed')}
      style={{ justifyContent: ALIGN[item.align ?? 'center'], y, order }}
    >
      <figure
        className={styles.tile}
        data-reveal={direction}
        style={{ width: !fill && item.width ? `${item.width * 100}%` : undefined } as CSSProperties}
      >
        <button
          type="button"
          className={styles.frame}
          data-reveal="wipe-up"
          style={{ aspectRatio: item.ratio, '--d': '200ms' } as CSSProperties}
          onClick={onOpen}
          aria-label={`View larger: ${item.media.alt}`}
        >
          <span className={styles.zoom}>
            <Media src={item.media.src} alt={item.media.alt} tone={item.media.tone} />
          </span>
          <span className={styles.viewHint} aria-hidden="true">
            <Expand size={14} strokeWidth={2} />
            View
          </span>
        </button>
        {item.caption && (
          <figcaption className={styles.caption} data-reveal="up" style={{ '--d': '500ms' } as CSSProperties}>
            {number !== undefined && <span className={styles.number}>{String(number).padStart(2, '0')}</span>}
            {item.caption}
          </figcaption>
        )}
      </figure>
    </m.li>
  )
}
