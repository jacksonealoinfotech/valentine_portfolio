import type { Variants } from 'motion/react'
import { EASE } from '@/utils/motion'

/**
 * Card entrance without `filter`: a lingering `filter` on an ancestor would
 * disable the glass cards' backdrop-filter, so surfaces only fade, lift and settle.
 */
export const cardIn: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease: EASE.outExpo } },
}

/** Small rows sliding in from the right inside a card. */
export const rowIn: Variants = {
  hidden: { opacity: 0, x: 16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE.outExpo } },
}
