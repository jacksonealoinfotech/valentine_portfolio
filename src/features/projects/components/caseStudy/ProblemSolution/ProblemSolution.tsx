import { ArrowRight, Check, X } from 'lucide-react'
import type { CSSProperties } from 'react'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'
import styles from './ProblemSolution.module.css'

const ARCHES = 8
const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export interface ProblemSolutionProps {
  problem: readonly string[]
  solution: readonly string[]
}

/** Glassy panel: problems slide in from the left, solutions from the right, arches rise behind. */
export function ProblemSolution({ problem, solution }: ProblemSolutionProps) {
  const { ref, revealed } = useReveal<HTMLElement>(0.25)

  return (
    <section ref={ref} className={cn(styles.panel, revealed && 'is-revealed')} aria-label="Problem and solution">
      <div className={styles.arches} aria-hidden="true">
        {Array.from({ length: ARCHES }, (_, i) => (
          <span key={i} className={styles.arch} data-reveal="up" style={delay(i * 70)} />
        ))}
      </div>

      <div className={styles.col}>
        <h2 className={styles.heading} data-reveal="fade" style={delay(200)}>
          The Problem
        </h2>
        <ul className={styles.list}>
          {problem.map((item, i) => (
            <li key={item} className={styles.item} data-reveal="left" style={delay(320 + i * 70)}>
              <span className={cn(styles.marker, styles.markerProblem)} aria-hidden="true">
                <X size={12} strokeWidth={2.5} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <span className={styles.pivot} data-reveal="pop" style={delay(600)} aria-hidden="true">
        <ArrowRight size={18} strokeWidth={2} />
      </span>

      <div className={cn(styles.col, styles.end)}>
        <h2 className={styles.heading} data-reveal="fade" style={delay(260)}>
          The Solution
        </h2>
        <ul className={styles.list}>
          {solution.map((item, i) => (
            <li key={item} className={styles.item} data-reveal="right" style={delay(380 + i * 70)}>
              {item}
              <span className={cn(styles.marker, styles.markerSolution)} aria-hidden="true">
                <Check size={12} strokeWidth={2.5} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
