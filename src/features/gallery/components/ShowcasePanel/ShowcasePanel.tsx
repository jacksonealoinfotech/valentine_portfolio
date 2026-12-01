import { m, type Variants } from 'motion/react'
import { ArrowUpRight, Images } from 'lucide-react'
import { Link } from 'react-router'
import { Media, SpotlightCard } from '@/components/ui'
import { galleryCollectionPath } from '@/constants/routes'
import type { ProjectMedia } from '@/features/projects'
import { useReveal } from '@/hooks/useReveal'
import { useTilt } from '@/hooks/useTilt'
import { cn } from '@/utils/cn'
import { EASE, fadeUp, stagger } from '@/utils/motion'
import type { ShowcaseItem } from '../../types'
import styles from './ShowcasePanel.module.css'

export interface ShowcasePanelProps {
  item: ShowcaseItem
  /** Position in the list — drives the "01" index and alternating layout. */
  index: number
  /** Artwork in the collection this panel opens (used for the count, thumbnails and the deck). */
  works: readonly ProjectMedia[]
}

const THUMBS = 3

const panel: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE.outExpo, staggerChildren: 0.08, delayChildren: 0.15 } },
}

const art: Variants = {
  hidden: { opacity: 0, scale: 0.94, clipPath: 'inset(10% 10% 10% 10% round 16px)' },
  visible: {
    opacity: 1,
    scale: 1,
    clipPath: 'inset(0% 0% 0% 0% round 16px)',
    transition: { duration: 1.1, ease: EASE.outExpo },
  },
}

/**
 * A collection entry: frosted spotlight card linking to its collection screen. Copy staggers in,
 * the cover unmasks over a small deck of the collection's other pieces, which fan out on hover.
 */
export function ShowcasePanel({ item, index, works }: ShowcasePanelProps) {
  const { ref, revealed } = useReveal<HTMLLIElement>(0.2)
  const tilt = useTilt<HTMLDivElement>(6)
  const titleId = `${item.id}-title`

  const deck = works.filter((work) => work.alt !== item.media.alt).slice(0, 2)
  const thumbs = works.slice(0, THUMBS)
  const extra = works.length - thumbs.length

  return (
    <m.li
      ref={ref}
      className={cn(styles.item, revealed && 'is-revealed')}
      initial="hidden"
      animate={revealed ? 'visible' : 'hidden'}
      variants={panel}
    >
      <Link to={galleryCollectionPath(item.id)} className={styles.link} aria-labelledby={titleId}>
        <SpotlightCard className={cn(styles.panel, index % 2 === 1 && styles.reverse)}>
          <div className={styles.copy}>
            <m.div className={styles.metaRow} variants={fadeUp}>
              <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
              <span className={styles.rule} aria-hidden="true" />
              {works.length > 0 && (
                <span className={styles.badge}>
                  <Images size={13} strokeWidth={1.75} aria-hidden="true" />
                  {works.length} {works.length === 1 ? 'work' : 'works'}
                </span>
              )}
            </m.div>

            <m.div variants={stagger(0.08)} className={styles.body}>
              <m.h3 id={titleId} className={styles.title} variants={fadeUp}>
                {item.title}
              </m.h3>
              <m.p className={styles.text} variants={fadeUp}>
                {item.description}
              </m.p>
            </m.div>

            <m.div className={styles.footer} variants={fadeUp}>
              {thumbs.length > 0 && (
                <span className={styles.thumbs} aria-hidden="true">
                  {thumbs.map((work) => (
                    <span key={work.alt} className={styles.thumb}>
                      <Media src={work.src} alt="" tone={work.tone} />
                    </span>
                  ))}
                  {extra > 0 && <span className={cn(styles.thumb, styles.more)}>+{extra}</span>}
                </span>
              )}
              <span className={styles.cta}>
                View collection
                <span className={styles.ctaIcon} aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={2} />
                </span>
              </span>
            </m.div>
          </div>

          <div
            ref={tilt.ref}
            className={styles.art}
            onPointerMove={tilt.onPointerMove}
            onPointerLeave={tilt.onPointerLeave}
          >
            {deck.map((work, layer) => (
              <span key={work.alt} className={cn(styles.layer, styles[`layer${layer + 1}`])} aria-hidden="true">
                <Media src={work.src} alt="" tone={work.tone} />
              </span>
            ))}
            {/* tilt lives on its own layer so it never fights the reveal transform */}
            <div className={styles.tilt}>
              <m.div className={styles.cover} variants={art}>
                <Media src={item.media.src} alt={item.media.alt} tone={item.media.tone} className={styles.coverMedia} />
                <span className={styles.glare} aria-hidden="true" />
              </m.div>
            </div>
          </div>
        </SpotlightCard>
      </Link>
    </m.li>
  )
}
