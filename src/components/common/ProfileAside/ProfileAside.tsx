import type { CSSProperties } from 'react'
import { cn } from '@/utils/cn'
import styles from './ProfileAside.module.css'

export interface ProfileAsideProps {
  lines: readonly { text: string; tone: 'lime' | 'white' | 'ember' }[]
  tagline: string
  size?: 'md' | 'lg'
  className?: string
}

/** Right-aligned name/role block with a tagline, used in page heroes. Children use motion.css reveals. */
export function ProfileAside({ lines, tagline, size = 'md', className }: ProfileAsideProps) {
  return (
    <div className={cn(styles.aside, styles[size], className)}>
      <p className={styles.lines}>
        {lines.map((line, index) => (
          <span key={line.text} className="mask">
            <span
              data-reveal="rise"
              className={styles[line.tone]}
              style={{ '--d': `${250 + index * 110}ms` } as CSSProperties}
            >
              {line.text}
            </span>
          </span>
        ))}
      </p>
      <p className={styles.tagline} data-reveal="fade" style={{ '--d': '550ms' } as CSSProperties}>
        {tagline}
      </p>
    </div>
  )
}
