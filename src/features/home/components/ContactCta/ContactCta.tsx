import { useRef } from 'react'
import { Mail, MapPin } from 'lucide-react'
import { m, useInView } from 'motion/react'
import { Container, PillLink } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { useIntro } from '@/contexts'
import { HOME_COPY } from '../../constants'
import { fadeUp, SOFT, stagger } from '../../motion'
import styles from './ContactCta.module.css'

const { eyebrow, title, accent, description } = HOME_COPY.contact

/** Closing invitation to get in touch — a single glass panel above the footer. */
export function ContactCta() {
  const ref = useRef<HTMLDivElement>(null)
  const { isIntroComplete } = useIntro()
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })

  return (
    <section className={styles.section} aria-labelledby="contact-cta-title">
      <Container size="content">
        <m.div
          ref={ref}
          className={styles.panel}
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={inView && isIntroComplete ? { opacity: 1, y: 0, scale: 1 } : undefined}
          transition={SOFT}
        >
          <span className={styles.glow} aria-hidden="true" />

          <m.div
            className={styles.content}
            initial="hidden"
            animate={inView && isIntroComplete ? 'show' : 'hidden'}
            variants={stagger(0.08, 0.15)}
          >
            <m.p className={styles.eyebrow} variants={fadeUp}>
              <span className={styles.pulse} aria-hidden="true" />
              {eyebrow}
            </m.p>
            <m.h2 id="contact-cta-title" className={styles.title} variants={fadeUp}>
              {title} <em className={styles.accent}>{accent}</em>
            </m.h2>
            <m.p className={styles.description} variants={fadeUp}>
              {description}
            </m.p>
          </m.div>

          <m.div
            className={styles.actions}
            initial="hidden"
            animate={inView && isIntroComplete ? 'show' : 'hidden'}
            variants={stagger(0.08, 0.3)}
          >
            <m.div variants={fadeUp}>
              <PillLink to={ROUTES.contact} variant="solid">
                Get in touch
              </PillLink>
            </m.div>
            <m.div variants={fadeUp}>
              <PillLink
                to={`mailto:${SITE.contact.email}`}
                variant="glass"
                icon={<Mail size={16} strokeWidth={1.75} />}
              >
                Email me
              </PillLink>
            </m.div>
            <m.p className={styles.location} variants={fadeUp}>
              <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
              {SITE.contact.locationLong}
            </m.p>
          </m.div>
        </m.div>
      </Container>
    </section>
  )
}
