import { ArrowUpRight, AtSign, Mail, MapPin, MessageSquareQuote, Moon, Phone, PhoneCall, Sun } from 'lucide-react'
import { m } from 'motion/react'
import { Link } from 'react-router'
import { SpotlightCard } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { useReveal } from '@/hooks/useReveal'
import { fadeUp, rise, stagger } from '@/utils/motion'
import { CONTACT_COPY } from '../../constants'
import { useLocalTime } from '../../hooks/useLocalTime'
import { cardIn } from '../../motion'
import { ContactMethodCard } from '../ContactMethodCard'
import { PresencePanel } from '../PresencePanel'
import styles from './ContactView.module.css'

const { email, phoneDisplay, phoneHref, locationLong, timeZone, timeZoneLabel } = SITE.contact

export function ContactView() {
  const { ref, revealed } = useReveal<HTMLDivElement>(0.05)
  const { time, isDaytime, isWorkingHours } = useLocalTime(timeZone)
  const state = revealed ? 'visible' : 'hidden'
  const DayIcon = isDaytime ? Sun : Moon

  return (
    <div ref={ref} className={styles.view}>
      <span className={styles.aura} aria-hidden="true" />

      <m.header className={styles.header} initial="hidden" animate={state} variants={stagger(0.09, 0.1)}>
        <m.p className={styles.eyebrow} variants={fadeUp}>
          <span className={styles.pulse} aria-hidden="true" />
          {CONTACT_COPY.eyebrow}
        </m.p>

        <h1 className={styles.title}>
          <span className="mask">
            <m.span className={styles.titleLine} variants={rise}>
              {CONTACT_COPY.title} <em className={styles.accent}>{CONTACT_COPY.accent}</em>
            </m.span>
          </span>
        </h1>

        <m.p className={styles.intro} variants={fadeUp}>
          {CONTACT_COPY.intro}
        </m.p>
      </m.header>

      <m.ul className={styles.bento} initial="hidden" animate={state} variants={stagger(0.1, 0.35)}>
        <m.li className={styles.email} variants={cardIn}>
          <ContactMethodCard
            featured
            Icon={AtSign}
            label="Email"
            value={email}
            href={`mailto:${email}`}
            meta="Best for project briefs, roles and introductions."
            action={{ label: 'Write to me', href: `mailto:${email}`, icon: <Mail size={16} strokeWidth={1.75} /> }}
            copyValue={email}
          />
        </m.li>

        <m.li className={styles.phone} variants={cardIn}>
          <ContactMethodCard
            Icon={Phone}
            label="Phone"
            value={phoneDisplay}
            href={`tel:${phoneHref}`}
            meta="Best reached during IST working hours."
            action={{ label: 'Call', href: `tel:${phoneHref}`, icon: <PhoneCall size={16} strokeWidth={1.75} /> }}
            copyValue={phoneDisplay}
          />
        </m.li>

        <m.li className={styles.location} variants={cardIn}>
          <ContactMethodCard tone="ember" Icon={MapPin} label="Based in" value={locationLong} meta={timeZoneLabel}>
            <div className={styles.clock}>
              <span className={styles.clockIcon} aria-hidden="true">
                <DayIcon size={16} strokeWidth={1.75} />
              </span>
              <span className={styles.clockText}>
                <time className={styles.time} aria-label={`Local time ${time}`}>
                  {time}
                </time>
                <span className={styles.clockLabel}>Local time</span>
              </span>
              <span className={styles.status} data-online={isWorkingHours}>
                <span className={styles.statusDot} aria-hidden="true" />
                {isWorkingHours ? 'Working hours' : 'After hours'}
              </span>
            </div>
          </ContactMethodCard>
        </m.li>

        <m.li className={styles.presence} variants={cardIn}>
          <PresencePanel className={styles.fill} />
        </m.li>

        <m.li className={styles.testimonials} variants={cardIn}>
          <Link to={ROUTES.testimonials} className={styles.bannerLink}>
            <SpotlightCard tone="lavender" className={styles.banner}>
              <span className={styles.bannerIcon} aria-hidden="true">
                <MessageSquareQuote size={20} strokeWidth={1.75} />
              </span>
              <span className={styles.bannerText}>
                <span className={styles.bannerEyebrow}>{CONTACT_COPY.testimonials.eyebrow}</span>
                <span className={styles.bannerTitle}>{CONTACT_COPY.testimonials.title}</span>
                <span className={styles.bannerSub}>{CONTACT_COPY.testimonials.text}</span>
              </span>
              <span className={styles.bannerArrow} aria-hidden="true">
                <ArrowUpRight size={20} strokeWidth={1.75} />
              </span>
            </SpotlightCard>
          </Link>
        </m.li>
      </m.ul>
    </div>
  )
}
