import { LayoutGrid, MousePointerClick } from 'lucide-react'
import type { CSSProperties } from 'react'
import { ROUTES } from '@/constants/routes'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'
import type { GalleryCollection } from '../../types'
import { BackLink } from '../BackLink'
import styles from './CollectionHeader.module.css'

const delay = (ms: number, extra?: CSSProperties) => ({ '--d': `${ms}ms`, ...extra }) as CSSProperties

export interface CollectionHeaderProps {
  collection: GalleryCollection
  tagline: { lead: string; accent: string }
}

/** Back arrow + "Ideas With A Visual Voice" (handwritten or bold), with optional script subtitle & description. */
export function CollectionHeader({ collection, tagline }: CollectionHeaderProps) {
  const { ref, revealed } = useReveal<HTMLElement>(0.05)
  const { headingStyle, subtitle, description } = collection

  return (
    <header ref={ref} className={cn(styles.header, revealed && 'is-revealed')}>
      <div className={styles.titleRow}>
        <BackLink to={ROUTES.gallery} label="Back to gallery" className={styles.back} />

        {headingStyle === 'script' ? (
          <h1 className={cn(styles.title, styles.script)}>
            <span data-reveal="write" style={delay(150, { '--write-duration': '1500ms' } as CSSProperties)}>
              {tagline.lead}
            </span>{' '}
            <span className={styles.lime} data-reveal="write" style={delay(1350, { '--write-duration': '1500ms' } as CSSProperties)}>
              {tagline.accent}
            </span>
          </h1>
        ) : (
          <h1 className={cn(styles.title, styles.sans)}>
            <span className="mask">
              <span data-reveal="rise" style={delay(100)}>
                {tagline.lead} <span className={styles.lime}>{tagline.accent}</span>
              </span>
            </span>
          </h1>
        )}
      </div>

      <p className={styles.meta} data-reveal="fade" style={delay(headingStyle === 'script' ? 2400 : 450)}>
        <span className={styles.chip}>
          <LayoutGrid size={13} strokeWidth={2} aria-hidden="true" />
          {collection.items.length} pieces
        </span>
        <span className={styles.hint}>
          <MousePointerClick size={13} strokeWidth={2} aria-hidden="true" />
          Select any piece to view it larger
        </span>
      </p>

      {subtitle && (
        <p className={styles.subtitle}>
          <span className={styles.red} data-reveal="write" style={delay(500)}>
            {subtitle.accent}
          </span>{' '}
          <span data-reveal="write" style={delay(1300)}>
            {subtitle.rest}
          </span>
        </p>
      )}

      {description && (
        <p className={styles.description} data-reveal="fade" style={delay(subtitle ? 2100 : 600)}>
          {description}
        </p>
      )}
    </header>
  )
}
