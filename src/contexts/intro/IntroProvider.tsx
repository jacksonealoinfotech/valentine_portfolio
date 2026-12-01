import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { IntroContext } from './IntroContext'

/** Lets any page delay its entrance animations until the splash has left. */
export function IntroProvider({ children }: { children: ReactNode }) {
  const [isIntroComplete, setIsIntroComplete] = useState(false)
  const completeIntro = useCallback(() => setIsIntroComplete(true), [])
  const value = useMemo(() => ({ isIntroComplete, completeIntro }), [isIntroComplete, completeIntro])

  return <IntroContext.Provider value={value}>{children}</IntroContext.Provider>
}
