import type { Transition, Variants } from 'motion/react'

/** Mirrors --ease-out-expo in tokens.css so CSS and Motion feel identical. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const

export const SOFT: Transition = { duration: 1, ease: EASE_OUT_EXPO }

/** Parent that staggers its children's `hidden → show` variants. */
export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
})

/** Fade + lift + de-blur — the site's standard reveal. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: SOFT },
}

/** A line of display text rising out of its mask. */
export const lineRise: Variants = {
  hidden: { y: '115%', rotate: 2 },
  show: { y: '0%', rotate: 0, transition: { duration: 1.2, ease: EASE_OUT_EXPO } },
}
