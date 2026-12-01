export const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

/** Smooth start, gentle finish — used for perceived-progress animations. */
export const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
