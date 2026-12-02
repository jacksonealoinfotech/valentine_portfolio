import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Media } from '@/components/ui'
import { useInView } from '@/hooks/useInView'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/utils/cn'
import type { MediaGroup } from '../../../caseStudyTypes'
import styles from './MediaGroupView.module.css'

export interface MediaCarouselProps {
  group: MediaGroup
  delay?: number
  className?: string
}

type Direction = 'next' | 'prev'

const SWIPE_THRESHOLD = 40

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Auto-advancing image carousel. Each new slide wipes in over the previous one while it
 * slowly zooms (Ken Burns); the active dot fills up as a timer. Pauses on hover, focus or
 * when off screen, and supports swipe, arrow keys and the prev/next buttons.
 */
export function MediaCarousel({ group, delay = 250, className }: MediaCarouselProps) {
  const count = group.items.length
  const interval = group.autoplay ?? 3000
  const contain = group.fit === 'contain'

  const [active, setActive] = useState(0)
  const [leaving, setLeaving] = useState<number | null>(null)
  const [direction, setDirection] = useState<Direction>('next')
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const pointerStart = useRef<number | null>(null)

  const reducedMotion = usePrefersReducedMotion()
  const { ref: viewRef, inView } = useInView<HTMLDivElement>({ once: false, threshold: 0.3, rootMargin: '0px' })
  const paused = hovered || focused || !inView
  const autoplay = !reducedMotion

  const goTo = (index: number, dir: Direction) => {
    const next = (index + count) % count
    if (next === active) return
    setDirection(dir)
    setLeaving(active)
    setActive(next)
  }

  const next = () => goTo(active + 1, 'next')
  const prev = () => goTo(active - 1, 'prev')

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      next()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      prev()
    }
  }

  const handlePointerDown = (event: PointerEvent) => {
    pointerStart.current = event.clientX
  }

  const handlePointerUp = (event: PointerEvent) => {
    if (pointerStart.current === null) return
    const delta = event.clientX - pointerStart.current
    pointerStart.current = null
    if (Math.abs(delta) < SWIPE_THRESHOLD) return
    if (delta < 0) next()
    else prev()
  }

  return (
    <div
      ref={viewRef}
      className={cn(styles.carousel, className)}
      style={{ '--interval': `${interval}ms` } as CSSProperties}
      data-paused={paused || undefined}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
      }}
    >
      <div
        className={styles.frame}
        data-reveal="wipe-up"
        style={{ aspectRatio: group.ratio, '--d': `${delay}ms` } as CSSProperties}
      >
        {/* Carousel region: arrow keys and swipe are shortcuts; the buttons are the accessible controls. */}
        {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
        <section
          className={styles.stage}
          data-dir={direction}
          aria-roledescription="carousel"
          aria-label="Project images (use the arrow keys to browse)"
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => (pointerStart.current = null)}
          // The stage takes arrow-key input, so it must be focusable.
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
        >
          {group.items.map((item, index) => (
            <figure
              key={`${index}-${item.alt}`}
              className={cn(
                styles.slide,
                index === active && styles.slideActive,
                index === leaving && styles.slideLeaving,
              )}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}`}
              aria-hidden={index !== active}
            >
              <div className={cn(styles.slideInner, contain && styles.slideContain)}>
                {contain && item.src && <img src={item.src} alt="" aria-hidden="true" className={styles.backdrop} />}
                <Media src={item.src} alt={item.alt} tone={item.tone} />
              </div>
              {item.caption && <figcaption className={styles.slideCaption}>{item.caption}</figcaption>}
            </figure>
          ))}

          <div className={styles.shade} aria-hidden="true" />

          <span className={styles.counter} aria-live="polite">
            <span className={styles.counterCurrent}>{pad(active + 1)}</span>
            <span className={styles.counterTotal}> / {pad(count)}</span>
          </span>

          <div className={styles.arrows}>
            <button type="button" className={styles.arrow} aria-label="Previous image" onClick={prev}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" className={styles.arrow} aria-label="Next image" onClick={next}>
              <ChevronRight size={18} />
            </button>
          </div>
        </section>
      </div>

      <div className={styles.dots}>
        {group.items.map((item, index) => (
          <button
            key={`${index}-${item.alt}`}
            type="button"
            className={cn(styles.dot, index === active && styles.dotActive)}
            aria-label={`Show image ${index + 1}`}
            aria-current={index === active}
            onClick={() => goTo(index, index > active ? 'next' : 'prev')}
          >
            {index === active && (
              // Keyed on the slide so the timer restarts on every change; its end advances the carousel.
              <span
                key={active}
                className={cn(styles.dotFill, autoplay && styles.dotFillRunning)}
                onAnimationEnd={autoplay ? next : undefined}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
