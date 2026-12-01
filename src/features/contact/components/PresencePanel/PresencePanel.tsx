import { ArrowUpRight, BriefcaseBusiness, Camera, FileText, type LucideIcon } from 'lucide-react'
import { m } from 'motion/react'
import { SpotlightCard } from '@/components/ui'
import { SITE } from '@/constants/site'
import { stagger } from '@/utils/motion'
import { CONTACT_COPY, PRESENCE, type PresenceKey } from '../../constants'
import { rowIn } from '../../motion'
import styles from './PresencePanel.module.css'

const ICONS: Record<PresenceKey, LucideIcon> = {
  linkedin: BriefcaseBusiness,
  instagram: Camera,
  resume: FileText,
}

/** Social / resume links. Empty entries in SITE.social render as a muted "Soon" row. */
export function PresencePanel({ className }: { className?: string }) {
  return (
    <SpotlightCard className={className}>
      <section className={styles.panel} aria-labelledby="presence-title">
        <header className={styles.header}>
          <h2 id="presence-title" className={styles.title}>
            {CONTACT_COPY.presenceTitle}
          </h2>
          <p className={styles.hint}>{CONTACT_COPY.presenceHint}</p>
        </header>

        <m.ul className={styles.list} variants={stagger(0.08, 0.35)}>
          {PRESENCE.map(({ key, label, hint }) => {
            const href = SITE.social[key]
            const Icon = ICONS[key]
            const inner = (
              <>
                <span className={styles.icon} aria-hidden="true">
                  <Icon size={17} strokeWidth={1.75} />
                </span>
                <span className={styles.text}>
                  <span className={styles.label}>{label}</span>
                  <span className={styles.sub}>{hint}</span>
                </span>
              </>
            )

            return (
              <m.li key={key} variants={rowIn}>
                {href ? (
                  <a href={href} target="_blank" rel="noreferrer" className={styles.row}>
                    {inner}
                    <ArrowUpRight size={18} strokeWidth={1.75} className={styles.arrow} aria-hidden="true" />
                    <span className="visually-hidden">(opens in a new tab)</span>
                  </a>
                ) : (
                  <div className={`${styles.row} ${styles.disabled}`} aria-disabled="true">
                    {inner}
                    <span className={styles.badge}>Soon</span>
                  </div>
                )}
              </m.li>
            )
          })}
        </m.ul>
      </section>
    </SpotlightCard>
  )
}
