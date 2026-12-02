import type { CSSProperties } from 'react'
import { Media } from '@/components/ui'
import { cn } from '@/utils/cn'
import type { MediaGroup } from '../../../caseStudyTypes'
import { MediaCarousel } from './MediaCarousel'
import styles from './MediaGroupView.module.css'

export interface MediaGroupViewProps {
  group: MediaGroup
  /** Reveal delay (ms) for the first frame; following frames stagger after it. */
  delay?: number
  className?: string
}

/** One or more images (or placeholders) that wipe open on reveal and zoom gently on hover. */
export function MediaGroupView({ group, delay = 250, className }: MediaGroupViewProps) {
  if (group.autoplay && group.items.length > 1) {
    return <MediaCarousel group={group} delay={delay} className={className} />
  }

  const spans = group.spans ?? group.items.map(() => 1)

  return (
    <div
      className={cn(styles.group, className)}
      style={{ aspectRatio: group.ratio, gridTemplateColumns: spans.map((s) => `minmax(0, ${s}fr)`).join(' ') }}
    >
      {group.items.map((item, index) => (
        <figure
          key={item.alt}
          className={styles.frame}
          data-reveal="wipe-up"
          style={{ '--d': `${delay + index * 140}ms` } as CSSProperties}
        >
          <div className={styles.zoom}>
            <Media src={item.src} alt={item.alt} tone={item.tone} />
          </div>
          {item.caption && (
            <figcaption
              className={styles.caption}
              data-reveal="up"
              style={{ '--d': `${delay + 700}ms` } as CSSProperties}
            >
              {item.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  )
}
