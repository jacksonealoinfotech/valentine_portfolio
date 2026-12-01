import type { CSSProperties } from 'react'
import { m } from 'motion/react'
import { Sparkles } from 'lucide-react'
import { ROUTES } from '@/constants/routes'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'
import { fadeUp, rise, stagger } from '@/utils/motion'
import type { GalleryContent } from '../../types'
import { BackLink } from '../BackLink'
import styles from './GalleryHero.module.css'

export interface GalleryHeroProps {
  content: GalleryContent
  /** Live totals derived from the collection data. */
  stats: { collections: number; works: number }
}

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`

/**
 * Gallery intro. Ambient light behind; eyebrow, title and intro stagger in once the splash has
 * cleared, then the handwritten tagline is "written" on as the signature beat.
 */
export function GalleryHero({ content, stats }: GalleryHeroProps) {
  const { ref, revealed } = useReveal<HTMLElement>(0.05)
  const state = revealed ? 'visible' : 'hidden'

  return (
    <header ref={ref} className={cn(styles.hero, revealed && 'is-revealed')} aria-labelledby="gallery-title">
      <div className={styles.ambient} aria-hidden="true">
        <span className={styles.glowLime} />
        <span className={styles.glowEmber} />
      </div>

      <m.div className={styles.inner} initial="hidden" animate={state} variants={stagger(0.09, 0.05)}>
        <m.div className={styles.topRow} variants={fadeUp}>
          <BackLink to={ROUTES.projects} label="Back to projects" text="Projects" variant="pill" />
        </m.div>

        <m.p className={styles.eyebrow} variants={fadeUp}>
          <Sparkles size={14} strokeWidth={1.75} className={styles.eyebrowIcon} aria-hidden="true" />
          <span>Visual archive</span>
          <span className={styles.dot} aria-hidden="true" />
          <span>{plural(stats.collections, 'collection')}</span>
          <span className={styles.dot} aria-hidden="true" />
          <span>{plural(stats.works, 'work')}</span>
        </m.p>

        <h1 id="gallery-title" className={styles.title}>
          <span className="mask">
            <m.span className={styles.titleLine} variants={rise}>
              <span className={styles.lime}>Graphics</span> Des<span className={styles.ember}>i</span>gns
            </m.span>
          </span>
        </h1>

        <m.p className={styles.intro} variants={fadeUp}>
          {content.introLines.join(' ')}
        </m.p>

        <p className={styles.tagline}>
          <span data-reveal="write" style={{ '--d': '900ms', '--write-duration': '1400ms' } as CSSProperties}>
            {content.tagline.lead}
          </span>{' '}
          <span
            className={styles.lime}
            data-reveal="write"
            style={{ '--d': '2000ms', '--write-duration': '1400ms' } as CSSProperties}
          >
            {content.tagline.accent}
          </span>
        </p>
      </m.div>
    </header>
  )
}
