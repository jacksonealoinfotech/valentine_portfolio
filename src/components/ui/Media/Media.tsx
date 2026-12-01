import { cn } from '@/utils/cn'
import { ImageIcon } from '../Icon'
import styles from './Media.module.css'

export type MediaTone = 'dark' | 'cream' | 'ember' | 'leaf' | 'teal' | 'crimson' | 'indigo' | 'mist' | 'blush' | 'sun' | 'cocoa'

export interface MediaProps {
  /** When missing, a styled placeholder is rendered instead of an <img>. */
  src?: string
  alt: string
  tone?: MediaTone
  className?: string
}

/** Fills its parent with an image (object-fit: cover) or a placeholder of the same size. */
export function Media({ src, alt, tone = 'dark', className }: MediaProps) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" decoding="async" className={cn(styles.media, styles.img, className)} />
  }

  return (
    // A styled stand-in for an image: role="img" + aria-label keeps it announced like one.
    // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
    <div role="img" aria-label={alt} className={cn(styles.media, styles.placeholder, styles[tone], className)}>
      <span className={styles.caption} aria-hidden="true">
        <ImageIcon size={20} />
        <span className={styles.captionText}>{alt}</span>
      </span>
    </div>
  )
}
