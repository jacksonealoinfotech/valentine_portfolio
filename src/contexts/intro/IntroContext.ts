import { createContext } from 'react'

export interface IntroContextValue {
  /** True once the splash has finished and the site is visible. */
  isIntroComplete: boolean
  completeIntro: () => void
}

export const IntroContext = createContext<IntroContextValue | null>(null)
