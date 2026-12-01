import { useContext } from 'react'
import { IntroContext } from './IntroContext'

export function useIntro() {
  const ctx = useContext(IntroContext)
  if (!ctx) throw new Error('useIntro must be used inside <IntroProvider>')
  return ctx
}
