import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Media } from '@/components/ui'
import { useInView } from '@/hooks/useInView'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/utils/cn'
import type { GallerySection } from '../../../caseStudyTypes'
import { CaseSection } from '../CaseSection'
import carousel from '../MediaGroupView/MediaGroupView.module.css'
import styles from './GalleryView.module.css'

const SWIPE_THRESHOLD = 40
/** Cards further than this from the centre are hidden (they wrap round out of sight). */
const VISIBLE_RANGE = 2

const pad = (n: number) => String(n).padStart(2, '0')

/** "4 / 5" → 1.25 (height per unit of width). */
const heightRatio = (ratio: string) => {
  const [w, h] = ratio.split('/').map((n) => Number.parseFloat(n))
  return w && h ? h / w : 1.25
}

/**
 * 3D coverflow of posters: the active one sits centre stage, its neighbours angle away
 * into depth. A blurred copy of the active poster tints the stage behind. Advances every
 * `autoplay` ms, looping; pauses on hover, focus or off screen. Swipe, arrow keys,
 * clicking a side poster, the dots or the arrow buttons all navigate.
 */
export function GalleryView({ section }: { section: GallerySection }) {
  const { items, ratio } = section
  const count = items.length
  const interval = section.autoplay ?? 3000

  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const pointerStart = useRef<number | null>(null)

  const reducedMotion = usePrefersReducedMotion()
  const { ref: viewRef, inView } = useInView<HTMLDivElement>({ once: false, threshold: 0.3, rootMargin: '0px' })
  const paused = hovered || focused || !inView

  const goTo = (index: number) => setActive(((index % count) + count) % count)
  const next = () => goTo(active + 1)
  const prev = () => goTo(active - 1)

  /** Shortest signed distance from the active card, so the ring wraps both ways. */
  const offsetOf = (index: number) => {
    let offset = (((index - active) % count) + count) % count
    if (offset > count / 2) offset -= count
    return offset
  }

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

  const current = items[active]

  return (
    <CaseSection id={section.id} title={section.title}>
      <div
        ref={viewRef}
        className={styles.gallery}
        style={{ '--interval': `${interval}ms`, '--card-ratio': heightRatio(ratio) } as CSSProperties}
        data-paused={paused || undefined}
        data-reveal="up"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
        }}
      >
        {/* Carousel region: arrow keys and swipe are shortcuts; the buttons are the accessible controls. */}
        {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
        <section
          className={styles.stage}
          aria-roledescription="carousel"
          aria-label={`${section.title} (use the arrow keys to browse)`}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => (pointerStart.current = null)}
          // The region takes arrow-key input, so it must be focusable.
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
        >
          {/* Ambient light: the active poster, blurred, cross-fading behind the stage. */}
          <div className={styles.ambient} aria-hidden="true">
            {items.map((item, i) =>
              item.src ? (
                <img
                  key={`${i}-${item.alt}`}
                  src={item.src}
                  alt=""
                  className={cn(styles.ambientImg, i === active && styles.ambientActive)}
                />
              ) : null,
            )}
          </div>
          <div className={styles.vignette} aria-hidden="true" />

          <ul className={styles.ring}>
            {items.map((item, i) => {
              const offset = offsetOf(i)
              const abs = Math.abs(offset)
              const isCenter = offset === 0
              const hidden = abs > VISIBLE_RANGE

              return (
                <li
                  key={`${i}-${item.alt}`}
                  className={cn(styles.card, isCenter && styles.cardCenter, hidden && styles.cardHidden)}
                  style={
                    {
                      '--offset': offset,
                      '--abs': abs,
                      '--sign': Math.sign(offset),
                      zIndex: 10 - abs,
                    } as CSSProperties
                  }
                  aria-hidden={!isCenter}
                >
                  <button
                    type="button"
                    className={styles.cardButton}
                    tabIndex={-1}
                    aria-label={`Show poster ${i + 1}`}
                    onClick={() => !isCenter && goTo(i)}
                  >
                    <span className={styles.cardInner}>
                      <Media src={item.src} alt={item.alt} tone={item.tone} />
                    </span>
                    {/* Keyed so the shine sweeps again each time a poster takes centre stage. */}
                    {isCenter && <span key={active} className={styles.shine} aria-hidden="true" />}
                  </button>
                </li>
              )
            })}
          </ul>
        </section>

        <div className={styles.footer}>
          <div className={styles.caption} aria-live="polite">
            <span className={styles.counter}>
              <span key={active} className={styles.counterCurrent}>
                {pad(active + 1)}
              </span>
              <span className={styles.counterTotal}>/ {pad(count)}</span>
            </span>
            <span key={current.alt} className={styles.captionText}>
              {current.alt}
            </span>
          </div>

          <div className={carousel.dots}>
            {items.map((item, i) => (
              <button
                key={`${i}-${item.alt}`}
                type="button"
                className={cn(carousel.dot, i === active && carousel.dotActive)}
                aria-label={`Show poster ${i + 1}`}
                aria-current={i === active}
                onClick={() => goTo(i)}
              >
                {i === active && (
                  // Keyed on the active poster so the timer restarts on every move; its end advances the ring.
                  <span
                    key={active}
                    className={cn(carousel.dotFill, !reducedMotion && carousel.dotFillRunning)}
                    onAnimationEnd={reducedMotion ? undefined : next}
                  />
                )}
              </button>
            ))}
          </div>

          <div className={styles.arrows}>
            <button type="button" className={carousel.arrow} aria-label="Previous poster" onClick={prev}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" className={carousel.arrow} aria-label="Next poster" onClick={next}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </CaseSection>
  )
}
