import { useEffect, useState, type CSSProperties } from 'react'
import { useIntro } from '@/contexts'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/utils/cn'
import styles from './SectionNav.module.css'

export interface SectionNavProps {
  sections: readonly { id: string; title: string }[]
}

/**
 * Fixed tick rail on the right edge (desktop). The tick for the section in view grows and
 * turns lime; hovering shows its name; clicking scrolls to it.
 */
export function SectionNav({ sections }: SectionNavProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const reducedMotion = usePrefersReducedMotion()
  const { isIntroComplete } = useIntro()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActiveId(visible.target.id)
      },
      // A thin band across the middle of the viewport decides the active section.
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [sections])

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <nav className={cn(styles.rail, isIntroComplete && styles.ready)} aria-label="Case study sections">
      <ol className={styles.list}>
        {sections.map(({ id, title }, index) => (
          <li key={id} style={{ '--i': index } as CSSProperties}>
            <button
              type="button"
              className={cn(styles.tick, activeId === id && styles.active)}
              aria-current={activeId === id ? 'true' : undefined}
              onClick={() => goTo(id)}
            >
              <span className={styles.label}>{title}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}
