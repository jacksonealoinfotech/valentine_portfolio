import { m } from 'motion/react'
import { ProfileAside } from '@/components/common'
import { SITE } from '@/constants/site'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'
import { fadeUp, rise, stagger } from '@/utils/motion'
import type { TestimonialsContent } from '../../types'
import { TrustStrip } from '../TrustStrip'
import styles from './TestimonialsHero.module.css'

export function TestimonialsHero({ content }: { content: TestimonialsContent }) {
  const { ref, revealed } = useReveal<HTMLElement>(0.05)
  const [first, ...rest] = SITE.fullNameLong.split(' ')

  return (
    <m.header
      ref={ref}
      // `is-revealed` drives the CSS-revealed ProfileAside; motion drives the rest.
      className={cn(styles.hero, revealed && 'is-revealed')}
      initial="hidden"
      animate={revealed ? 'visible' : 'hidden'}
      variants={stagger(0.1)}
    >
      <div className={styles.top}>
        <m.div variants={stagger(0.1)}>
          <h1 className={styles.title}>
            <span className="mask">
              <m.span className={styles.line} variants={rise}>
                {content.title.lead}
              </m.span>
            </span>
            <span className="mask">
              <m.span className={styles.line} variants={rise}>
                {content.title.plain} <span className={styles.lime}>{content.title.accent}</span>
              </m.span>
            </span>
          </h1>
          <m.p className={styles.subtitle} variants={fadeUp}>
            {content.subtitle}
          </m.p>
          <m.p className={styles.intro} variants={fadeUp}>
            {content.intro}
          </m.p>
        </m.div>

        <ProfileAside
          className={styles.aside}
          lines={[
            { text: first, tone: 'lime' },
            { text: rest.join(' '), tone: 'white' },
          ]}
          tagline={SITE.headline}
        />
      </div>

      <TrustStrip content={content} active={revealed} />
    </m.header>
  )
}
