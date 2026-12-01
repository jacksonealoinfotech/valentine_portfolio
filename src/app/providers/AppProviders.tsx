import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import type { ReactNode } from 'react'
import { IntroProvider } from '@/contexts'

/**
 * Single composition point for app-wide providers (theme, auth, query client…).
 * Add providers here so App.tsx and main.tsx never change.
 *
 * LazyMotion + domAnimation: only the DOM animation features ship (use `m.div`, not `motion.div`;
 * `strict` enforces it). MotionConfig `reducedMotion="user"`: transform movement is dropped
 * automatically when the visitor prefers reduced motion (opacity changes remain).
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <IntroProvider>{children}</IntroProvider>
      </MotionConfig>
    </LazyMotion>
  )
}
