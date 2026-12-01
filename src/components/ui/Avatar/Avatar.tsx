import { cn } from '@/utils/cn'
import styles from './Avatar.module.css'

const TONES = ['lime', 'ember', 'lavender', 'sage'] as const

/** "Hari & Jason" → "HJ", "Mira Mol" → "MM", "Vinod" → "V". */
function initials(name: string) {
  return name
    .split(/[^\p{L}]+/u)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]!.toUpperCase())
    .join('')
}

/** Stable colour per name so the same person always gets the same tone. */
function toneFor(name: string) {
  let hash = 0
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) | 0
  return TONES[Math.abs(hash) % TONES.length]
}

export interface AvatarProps {
  name: string
  size?: 'sm' | 'md'
  className?: string
}

/** Initials monogram used where there is no photo. Decorative: the name is always shown beside it. */
export function Avatar({ name, size = 'md', className }: AvatarProps) {
  return (
    <span aria-hidden="true" className={cn(styles.avatar, styles[size], styles[toneFor(name)], className)}>
      {initials(name)}
    </span>
  )
}
