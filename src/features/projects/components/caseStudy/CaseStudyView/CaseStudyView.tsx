import { useEffect, useMemo } from 'react'
import { useLocation } from 'react-router'
import { Container, ScrollProgress } from '@/components/ui'
import type { CaseStudy } from '../../../caseStudyTypes'
import { SectionIndexContext } from '../CaseSection'
import { CaseStudyHero } from '../CaseStudyHero'
import { ProblemSolution } from '../ProblemSolution'
import { SectionNav } from '../SectionNav'
import { ConclusionView } from '../sections/ConclusionView'
import { SectionRenderer } from '../sections/SectionRenderer'
import styles from './CaseStudyView.module.css'

/** Full case-study layout, driven entirely by a `CaseStudy` data object. */
export function CaseStudyView({ study }: { study: CaseStudy }) {
  const { hash } = useLocation()

  // Deep links like /projects/dream-cups#brand-testimonials scroll to that section.
  useEffect(() => {
    if (!hash) return
    const frame = requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash])

  const navItems = useMemo(
    () => [...study.sections.map(({ id, title }) => ({ id, title })), { id: 'conclusion', title: 'Conclusion' }],
    [study.sections],
  )
  const sectionIds = useMemo(() => navItems.map((item) => item.id), [navItems])

  return (
    <article className={styles.article}>
      <ScrollProgress />
      <div className={styles.ambient} aria-hidden="true" />
      <SectionIndexContext.Provider value={sectionIds}>
        <Container size="content" className={styles.content}>
          <CaseStudyHero study={study} />
          <ProblemSolution problem={study.problem} solution={study.solution} />
          {study.sections.map((section) => (
            <SectionRenderer key={section.id} section={section} />
          ))}
          <ConclusionView slug={study.slug} conclusion={study.conclusion} />
        </Container>
      </SectionIndexContext.Provider>
      <SectionNav sections={navItems} />
    </article>
  )
}
