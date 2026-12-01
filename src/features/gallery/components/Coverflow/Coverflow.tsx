import { useCallback, useEffect, useState, type CSSProperties } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { Media } from '@/components/ui'
import type { ProjectMedia } from '@/features/projects'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'
import { EASE } from '@/utils/motion'
import styles from './Coverflow.module.css'

export interface CoverflowProps {
  items: readonly ProjectMedia[]
  label: string
  startIndex?: number
  /** Autoplay interval in ms (0 disables). Pauses on hover/focus and for reduced motion. */
  interval?: number
}

const SWIPE_THRESHOLD = 40

/**
 * 3D cover-flow carousel. Slides fan out from a stack on reveal, the centre slide is sharp,
 * neighbours curve away in perspective with blur. Drag/swipe, arrow keys, the glass dock
 * (prev · dots · next · pause) or click a side slide. The active dot doubles as the autoplay timer.
 */
export function Coverflow({ items, label, startIndex = 0, interval = 3800 }: CoverflowProps) {
  const count = items.length
  const [active, setActive] = useState(startIndex % count)
  const [paused, setPaused] = useState(false)
  /** Explicit stop from the pause button — survives hover/focus changes. */
  const [stopped, setStopped] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const { ref, revealed } = useReveal<HTMLElement>(0.25)

  const go = useCallback((step: number) => setActive((current) => (current + step + count) % count), [count])

  const canAutoplay = !reducedMotion && interval > 0 && count > 1
  const playing = canAutoplay && revealed && !paused && !stopped

  // Restarts on every slide change so a manual step always gets a full interval.
  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => go(1), interval)
    return () => window.clearTimeout(timer)
    // `active` is deliberate: any slide change (manual or auto) restarts the countdown.
    // oxlint-disable-next-line react/exhaustive-effect-dependencies
  }, [playing, active, interval, go])

  /*
   * Ambient behaviour wired natively: pause on hover/focus, swipe/drag, and arrow keys while
   * focus is inside. The Previous/Next buttons remain the accessible controls.
   */
  useEffect(() => {
    const root = ref.current
    if (!root) return
    let dragStart: number | null = null

    const pause = () => setPaused(true)
    const resume = () => setPaused(false)
    const onFocusOut = (event: FocusEvent) => {
      if (!root.contains(event.relatedTarget as Node | null)) resume()
    }
    const onPointerDown = (event: PointerEvent) => {
      dragStart = event.clientX
    }
    const onPointerUp = (event: PointerEvent) => {
      if (dragStart === null) return
      const delta = event.clientX - dragStart
      dragStart = null
      if (Math.abs(delta) > SWIPE_THRESHOLD) go(delta < 0 ? 1 : -1)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') go(1)
      if (event.key === 'ArrowLeft') go(-1)
    }

    root.addEventListener('mouseenter', pause)
    root.addEventListener('mouseleave', resume)
    root.addEventListener('focusin', pause)
    root.addEventListener('focusout', onFocusOut)
    root.addEventListener('pointerdown', onPointerDown)
    root.addEventListener('pointerup', onPointerUp)
    root.addEventListener('keydown', onKeyDown)
    return () => {
      root.removeEventListener('mouseenter', pause)
      root.removeEventListener('mouseleave', resume)
      root.removeEventListener('focusin', pause)
      root.removeEventListener('focusout', onFocusOut)
      root.removeEventListener('pointerdown', onPointerDown)
      root.removeEventListener('pointerup', onPointerUp)
      root.removeEventListener('keydown', onKeyDown)
    }
  }, [ref, go])

  return (
    <section
      ref={ref}
      className={cn(styles.coverflow, revealed && styles.ready)}
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div className={styles.stage}>
        {items.map((item, index) => {
          let offset = index - active
          if (offset > count / 2) offset -= count
          if (offset < -count / 2) offset += count
          const distance = Math.abs(offset)
          const isActive = offset === 0

          return (
            <button
              key={item.alt}
              type="button"
              tabIndex={-1}
              className={cn(styles.slide, isActive && styles.current)}
              style={{ '--offset': offset, '--abs': distance } as CSSProperties}
              aria-hidden={distance > 1 || undefined}
              aria-label={isActive ? item.alt : `Show ${item.alt}`}
              onClick={() => !isActive && setActive(index)}
            >
              <Media src={item.src} alt={item.alt} tone={item.tone} />
            </button>
          )
        })}
      </div>

      <div className={styles.floor} aria-hidden="true" />

      <div className={styles.meta}>
        <p className={styles.caption} aria-hidden="true">
          <span className={styles.counter}>
            {String(active + 1).padStart(2, '0')}
            <span className={styles.counterTotal}> / {String(count).padStart(2, '0')}</span>
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <m.span
              key={active}
              className={styles.captionText}
              initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
              transition={{ duration: 0.35, ease: EASE.outExpo }}
            >
              {items[active]?.alt}
            </m.span>
          </AnimatePresence>
        </p>

        <div className={styles.dock}>
          <button type="button" className={styles.control} onClick={() => go(-1)} aria-label="Previous slide">
            <ChevronLeft size={18} strokeWidth={1.75} />
          </button>

          <div className={styles.dots}>
            {items.map((item, index) => {
              const isActive = index === active
              return (
                <button
                  key={item.alt}
                  type="button"
                  className={cn(styles.dotButton, isActive && styles.dotActive)}
                  onClick={() => setActive(index)}
                  aria-label={`Show slide ${index + 1}: ${item.alt}`}
                  aria-current={isActive || undefined}
                >
                  <span className={styles.dot}>
                    {isActive && playing && (
                      <span
                        key={active}
                        className={styles.progress}
                        style={{ '--interval': `${interval}ms` } as CSSProperties}
                      />
                    )}
                  </span>
                </button>
              )
            })}
          </div>

          <button type="button" className={styles.control} onClick={() => go(1)} aria-label="Next slide">
            <ChevronRight size={18} strokeWidth={1.75} />
          </button>

          {canAutoplay && (
            <>
              <span className={styles.divider} aria-hidden="true" />
              <button
                type="button"
                className={cn(styles.control, styles.toggle)}
                onClick={() => setStopped((value) => !value)}
                aria-label={stopped ? 'Play slideshow' : 'Pause slideshow'}
                aria-pressed={stopped}
              >
                {stopped ? <Play size={14} strokeWidth={2} /> : <Pause size={14} strokeWidth={2} />}
              </button>
            </>
          )}
        </div>
      </div>

      <p className="visually-hidden" aria-live={playing ? 'off' : 'polite'}>
        Slide {active + 1} of {count}: {items[active]?.alt}
      </p>
    </section>
  )
}
