import type { Variants } from 'motion/react'

/** Shared easing curves (cubic-bezier) for motion/react, mirroring the CSS tokens. */
export const EASE = {
  outExpo: [0.16, 1, 0.3, 1],
  inOut: [0.76, 0, 0.24, 1],
  in: [0.55, 0, 1, 0.45],
} as const

/** Parent that reveals its motion children one after another. */
export const stagger = (gap = 0.08, delay = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap, delayChildren: delay } },
})

/** Lift + fade + de-blur — the default entrance for blocks of content. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: EASE.outExpo } },
}

/**
 * Like fadeUp but without `filter` — use it on anything that contains glass
 * (backdrop-filter stops working under an ancestor that has a filter).
 */
export const lift: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE.outExpo } },
}

/** A line of text rising into a `.mask` wrapper. */
export const rise: Variants = {
  hidden: { y: '110%', rotate: 2 },
  visible: { y: '0%', rotate: 0, transition: { duration: 1, ease: EASE.outExpo } },
}

/** Small elements (chips, badges) springing in. */
export const pop: Variants = {
  hidden: { opacity: 0, scale: 0.85, y: 8 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 320, damping: 24 } },
}
