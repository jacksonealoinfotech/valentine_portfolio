import { createContext, useContext } from 'react'

/** Ordered section ids for the current case study, so each section can show "03 / 11". */
export const SectionIndexContext = createContext<readonly string[]>([])

export function useSectionNumber(id: string) {
  const ids = useContext(SectionIndexContext)
  const index = ids.indexOf(id)
  return index === -1 ? null : { number: index + 1, total: ids.length }
}
