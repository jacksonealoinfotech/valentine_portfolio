import { m, type Variants } from 'motion/react'
import { ProfileAside } from '@/components/common'
import { AnimatedStat } from '@/components/ui'
import { SITE } from '@/constants/site'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'
import { EASE, fadeUp, pop, rise, stagger } from '@/utils/motion'
import type { AboutContent } from '../../types'
import styles from './AboutHero.module.css'

const wipe: Variants = {
  hidden: { clipPath: 'inset(0% 100% 0% 0% round 999px)' },
  visible: { clipPath: 'inset(0% 0% 0% 0% round 999px)', transition: { duration: 0.9, ease: EASE.inOut } },
}

const banner: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 1, ease: EASE.outExpo } },
}

export function AboutHero({ content }: { content: AboutContent }) {
  const { ref, revealed } = useReveal<HTMLElement>(0.05)

  return (
    <m.header
      ref={ref}
      // `is-revealed` drives the CSS-revealed ProfileAside; motion drives the rest.
      className={cn(styles.hero, revealed && 'is-revealed')}
      initial="hidden"
      animate={revealed ? 'visible' : 'hidden'}
      variants={stagger(0.09)}
    >
      <div className={styles.top}>
        <m.div variants={stagger(0.1)}>
          <m.p className={styles.label} variants={wipe}>
            <span className={styles.labelDot} aria-hidden="true" />
            {content.label}
          </m.p>
          <h1 className={styles.title}>
            <span className="mask">
              <m.span className={styles.first} variants={rise}>
                {content.titleLines[0]}
              </m.span>
            </span>
            <span className="mask">
              <m.span className={styles.second} variants={rise}>
                {content.titleLines[1]}
              </m.span>
            </span>
          </h1>
        </m.div>
        <ProfileAside
          size="lg"
          className={styles.role}
          lines={content.roleLines.map((text) => ({ text, tone: 'ember' as const }))}
          tagline={SITE.headline}
        />
      </div>

      <m.p className={styles.bio} variants={fadeUp}>
        {content.bio}
      </m.p>

      <m.ul className={styles.skills} aria-label="Skills" variants={stagger(0.035, 0.1)}>
        {content.skills.map((skill) => (
          <m.li key={skill} className={styles.skill} variants={pop}>
            {skill}
          </m.li>
        ))}
      </m.ul>

      <m.div className={styles.banner} variants={banner}>
        <span className={styles.bannerRings} aria-hidden="true" />
        <AnimatedStat value={content.stat.value} active={revealed} durationMs={1200} className={styles.bannerValue} />
        <span className={styles.bannerLabel}>{content.stat.label}</span>
      </m.div>
    </m.header>
  )
}
