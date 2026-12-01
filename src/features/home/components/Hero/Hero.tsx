import type { PointerEvent } from 'react'
import { useRef } from 'react'
import { ArrowDown, Layers, MapPin, Sparkles } from 'lucide-react'
import {
  m,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { AnimatedStat, PillLink } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { useIntro } from '@/contexts'
import { PROJECTS } from '@/features/projects'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { HERO_TRAITS } from '../../constants'
import { fadeUp, lineRise, stagger } from '../../motion'
import styles from './Hero.module.css'
import { RotatingText } from './RotatingText'

const underline = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 1.1, ease: [0.65, 0, 0.35, 1], delay: 0.9 } },
} as const

/** Home intro statement. Plays once the splash has left; reacts gently to pointer & scroll. */
export function Hero() {
  const { isIntroComplete } = useIntro()
  const reduceMotion = usePrefersReducedMotion()
  const ref = useRef<HTMLElement>(null)

  // Scroll: copy drifts up and softens as the hero leaves the viewport.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -80])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, reduceMotion ? 1 : 0.15])
  const glowY = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '25%'])

  // Pointer: a faint spotlight trails the cursor.
  const pointerX = useMotionValue(30)
  const pointerY = useMotionValue(35)
  const springX = useSpring(pointerX, { stiffness: 60, damping: 20 })
  const springY = useSpring(pointerY, { stiffness: 60, damping: 20 })
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${springX}% ${springY}%, rgb(198 230 108 / 0.07), transparent 65%)`

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse' || reduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - rect.left) / rect.width) * 100)
    pointerY.set(((event.clientY - rect.top) / rect.height) * 100)
  }

  const facts = [
    { label: 'Based in', value: SITE.contact.location, Icon: MapPin },
    { label: 'Focus', value: SITE.specialties.join(' · '), Icon: Layers },
  ]

  return (
    <m.section
      ref={ref}
      className={styles.hero}
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      initial="hidden"
      animate={isIntroComplete ? 'show' : 'hidden'}
      variants={stagger(0.1)}
    >
      {/* Ambient light */}
      <div className={styles.ambient} aria-hidden="true">
        <m.div className={styles.glows} style={{ y: glowY }}>
          <span className={styles.glowLime} />
          <span className={styles.glowEmber} />
        </m.div>
        <m.div className={styles.spotlight} style={{ backgroundImage: spotlight }} />
      </div>

      <m.div className={styles.main} style={{ y: copyY, opacity: copyOpacity }}>
        <div className={styles.copy}>
          <m.p className={styles.eyebrow} variants={fadeUp}>
            <Sparkles size={14} strokeWidth={1.75} className={styles.eyebrowIcon} aria-hidden="true" />
            {SITE.roles.map((role, index) => (
              <span key={role} className={styles.role}>
                {index > 0 && <span className={styles.roleDot} aria-hidden="true" />}
                {role}
              </span>
            ))}
          </m.p>

          <m.h1 id="hero-title" className={styles.title} variants={stagger(0.12)}>
            <span className={styles.line}>
              <m.span className={styles.lineInner} variants={lineRise}>
                I design through{' '}
                <em className={styles.em}>
                  Research
                  <m.span className={styles.underline} variants={underline} aria-hidden="true" />
                </em>
              </m.span>
            </span>
            <span className={styles.line}>
              <m.span className={styles.lineInner} variants={lineRise}>
                &amp;{' '}
                <em className={styles.em}>
                  System Thinking
                  <m.span className={styles.underline} variants={underline} aria-hidden="true" />
                </em>
              </m.span>
            </span>
          </m.h1>

          <m.p className={styles.tagline} variants={fadeUp}>
            <RotatingText items={HERO_TRAITS} active={isIntroComplete} />
          </m.p>
        </div>

        <m.div className={styles.actions} variants={stagger(0.08, 0.35)}>
          <m.div variants={fadeUp}>
            <PillLink to={ROUTES.projects} variant="solid">
              View all projects
            </PillLink>
          </m.div>
          <m.div variants={fadeUp}>
            <PillLink to={ROUTES.testimonials} variant="glass">
              Client Testimonials
            </PillLink>
          </m.div>
        </m.div>
      </m.div>

      <m.div className={styles.panel} variants={fadeUp}>
        <ul className={styles.facts} aria-label="At a glance">
          {facts.map(({ label, value, Icon }) => (
            <li key={label} className={styles.fact}>
              <span className={styles.factIcon} aria-hidden="true">
                <Icon size={16} strokeWidth={1.75} />
              </span>
              <span className={styles.factText}>
                <span className={styles.factLabel}>{label}</span>
                <span className={styles.factValue}>{value}</span>
              </span>
            </li>
          ))}
          <li className={styles.fact}>
            <AnimatedStat value={String(PROJECTS.length)} active={isIntroComplete} className={styles.factStat} />
            <span className={styles.factText}>
              <span className={styles.factLabel}>Selected</span>
              <span className={styles.factValue}>Projects &amp; collections</span>
            </span>
          </li>
        </ul>

        <a href="#selected-work" className={styles.scrollCue}>
          <span>Explore work</span>
          <span className={styles.scrollIcon} aria-hidden="true">
            <ArrowDown size={16} strokeWidth={1.75} />
          </span>
        </a>
      </m.div>
    </m.section>
  )
}
