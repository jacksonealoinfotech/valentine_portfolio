import { useIntro } from '@/contexts'
import { useInView } from './useInView'

/**
 * Scroll-reveal trigger used with styles/motion.css.
 * `revealed` turns true once the element is in view AND the splash intro has finished,
 * so nothing animates hidden behind the splash.
 */
export function useReveal<T extends Element>(threshold = 0.2) {
  const { isIntroComplete } = useIntro()
  const { ref, inView } = useInView<T>({ threshold })
  return { ref, revealed: inView && isIntroComplete }
}
