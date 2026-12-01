import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Media } from '@/components/ui'
import type { ProjectMedia } from '@/features/projects'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { EASE } from '@/utils/motion'
import styles from './Lightbox.module.css'

export interface LightboxProps {
  items: readonly ProjectMedia[]
  /** Open item index, or null when closed. */
  index: number | null
  onChange: (index: number | null) => void
}

/**
 * Full-screen viewer for a collection. Esc closes, ← → navigate, focus moves into the dialog
 * on open and back to the tile that opened it on close.
 * Rendered into <body> via a portal so no transformed/stacking ancestor can trap or cover it.
 */
export function Lightbox({ items, index, onChange }: LightboxProps) {
  const open = index !== null
  return createPortal(
    <AnimatePresence>{open && <LightboxDialog items={items} index={index} onChange={onChange} />}</AnimatePresence>,
    document.body,
  )
}

function LightboxDialog({ items, index, onChange }: { items: readonly ProjectMedia[]; index: number; onChange: LightboxProps['onChange'] }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const returnFocus = useRef<Element | null>(null)
  const item = items[index]
  const count = items.length
  useLockBodyScroll()

  const go = useCallback((step: number) => onChange((index + step + count) % count), [index, count, onChange])
  const close = useCallback(() => onChange(null), [onChange])

  useEffect(() => {
    returnFocus.current = document.activeElement
    closeRef.current?.focus()
    return () => {
      if (returnFocus.current instanceof HTMLElement) returnFocus.current.focus()
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') go(1)
      if (event.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [close, go])

  if (!item) return null

  return (
    <m.dialog
      open
      aria-modal="true"
      aria-label={item.alt}
      className={styles.dialog}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      transition={{ duration: 0.3 }}
    >
      <button type="button" className={styles.backdrop} onClick={close} aria-label="Close viewer" tabIndex={-1} />

      <div className={styles.stage}>
        <AnimatePresence mode="wait" initial={false}>
          <m.figure
            key={index}
            className={styles.figure}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -8 }}
            transition={{ duration: 0.45, ease: EASE.outExpo }}
          >
            <div className={styles.frame}>
              <Media src={item.src} alt={item.alt} tone={item.tone} />
            </div>
            <figcaption className={styles.caption}>{item.alt}</figcaption>
          </m.figure>
        </AnimatePresence>
      </div>

      <button ref={closeRef} type="button" className={styles.close} onClick={close} aria-label="Close viewer">
        <X size={20} strokeWidth={1.75} />
      </button>
      {count > 1 && (
        <>
          <button type="button" className={`${styles.nav} ${styles.prev}`} onClick={() => go(-1)} aria-label="Previous piece">
            <ChevronLeft size={22} strokeWidth={1.75} />
          </button>
          <button type="button" className={`${styles.nav} ${styles.next}`} onClick={() => go(1)} aria-label="Next piece">
            <ChevronRight size={22} strokeWidth={1.75} />
          </button>
        </>
      )}
    </m.dialog>
  )
}
