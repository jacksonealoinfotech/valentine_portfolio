/** Timing + thresholds for the splash sequence. Tweak the feel here, not in components. */
export const SPLASH_CONFIG = {
  /** Total time the bar takes to fill (ms) when assets are already ready. */
  durationMs: 4200,
  reducedMotionDurationMs: 800,
  /** Progress (%) at which each part of the signature slides in. */
  revealAt: {
    firstName: 28,
    lastName: 62,
  },
  /** While assets are still loading the bar idles just below 100. */
  waitingCap: 94,
  /** Pause on the finished state (the signature underline draws here) before leaving (ms). */
  holdMs: 950,
  /** When the "Skip intro" control appears (ms). */
  skipVisibleAfterMs: 1200,
  /** Status line under the bar — each label shows from its `at` percentage. */
  status: [
    { at: 0, label: 'Loading portfolio' },
    { at: 28, label: 'Setting the type' },
    { at: 62, label: 'Framing the work' },
    { at: 100, label: 'Welcome' },
  ],
  /** Fonts that must be ready before the splash completes. */
  criticalFonts: ['400 64px "Corinthia"', '500 16px "Inter Tight"', '800 64px "Inter Tight"'],
} as const

/** Easing curves live in utils/motion; re-exported so splash components keep one import. */
export { EASE } from '@/utils/motion'
