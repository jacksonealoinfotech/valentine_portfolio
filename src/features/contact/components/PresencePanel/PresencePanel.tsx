import { ArrowUpRight, Download, FileText, type LucideIcon } from 'lucide-react'
import { m } from 'motion/react'
import { SpotlightCard } from '@/components/ui'
import { SITE } from '@/constants/site'
import { stagger } from '@/utils/motion'
import { CONTACT_COPY, RESUME_ACTIONS } from '../../constants'
import { rowIn } from '../../motion'
import styles from './PresencePanel.module.css'

const ICONS: Record<(typeof RESUME_ACTIONS)[number]['key'], LucideIcon> = {
  view: FileText,
  download: Download,
}

/** Resume panel: view the PDF in a new tab, or download it. */
export function PresencePanel({ className }: { className?: string }) {
  const { url, fileName } = SITE.resume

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
          {RESUME_ACTIONS.map(({ key, label, hint }) => {
            const Icon = ICONS[key]
            const isView = key === 'view'

            return (
              <m.li key={key} variants={rowIn}>
                <a
                  href={url}
                  className={styles.row}
                  {...(isView ? { target: '_blank', rel: 'noreferrer' } : { download: fileName })}
                >
                  <span className={styles.icon} aria-hidden="true">
                    <Icon size={17} strokeWidth={1.75} />
                  </span>
                  <span className={styles.text}>
                    <span className={styles.label}>{label}</span>
                    <span className={styles.sub}>{hint}</span>
                  </span>
                  {isView ? (
                    <>
                      <ArrowUpRight size={18} strokeWidth={1.75} className={styles.arrow} aria-hidden="true" />
                      <span className="visually-hidden">(opens in a new tab)</span>
                    </>
                  ) : (
                    <Download size={18} strokeWidth={1.75} className={styles.arrow} aria-hidden="true" />
                  )}
                </a>
              </m.li>
            )
          })}
        </m.ul>
      </section>
    </SpotlightCard>
  )
}
