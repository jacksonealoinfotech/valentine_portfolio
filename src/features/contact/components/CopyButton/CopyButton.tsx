import { Check, Copy } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { cn } from '@/utils/cn'
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard'
import styles from './CopyButton.module.css'

export interface CopyButtonProps {
  value: string
  /** What is being copied, for the accessible name ("Copy email"). */
  label: string
  className?: string
}

const swap = {
  initial: { opacity: 0, scale: 0.5, rotate: -30 },
  animate: { opacity: 1, scale: 1, rotate: 0 },
  exit: { opacity: 0, scale: 0.5, rotate: 30 },
  transition: { type: 'spring', stiffness: 520, damping: 28 },
} as const

/** Icon + text button that copies `value`, confirming with an animated check. */
export function CopyButton({ value, label, className }: CopyButtonProps) {
  const { copied, copy } = useCopyToClipboard()

  return (
    <button
      type="button"
      className={cn(styles.button, copied && styles.copied, className)}
      onClick={() => void copy(value)}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
    >
      <span className={styles.icon} aria-hidden="true">
        <AnimatePresence initial={false} mode="popLayout">
          {copied ? (
            <m.span key="check" className={styles.glyph} {...swap}>
              <Check size={15} strokeWidth={2.25} />
            </m.span>
          ) : (
            <m.span key="copy" className={styles.glyph} {...swap}>
              <Copy size={15} strokeWidth={1.75} />
            </m.span>
          )}
        </AnimatePresence>
      </span>
      <span className={styles.text} aria-hidden="true">
        {copied ? 'Copied' : 'Copy'}
      </span>
      <span className="visually-hidden" aria-live="polite">
        {copied ? `${label} copied to clipboard` : ''}
      </span>
    </button>
  )
}
