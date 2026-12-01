import { m } from 'motion/react'
import type { ReactNode } from 'react'
import { CtaLink, PillLink, SpotlightCard } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
import { useReveal } from '@/hooks/useReveal'
import { fadeUp } from '@/utils/motion'
import styles from './CtaBanner.module.css'

export interface CtaBannerProps {
  id: string
  /** Heading; wrap the highlighted part in <CtaBanner.Accent>. */
  title: ReactNode
  text: string
  primary?: { label: string; to: string }
  secondary?: { label: string; to: string }
}

/** Closing call-to-action card used at the end of long pages. */
export function CtaBanner({
  id,
  title,
  text,
  primary = { label: 'Get in touch', to: ROUTES.contact },
  secondary = { label: 'View projects', to: ROUTES.projects },
}: CtaBannerProps) {
  const { ref, revealed } = useReveal<HTMLElement>(0.3)

  return (
    <m.section
      ref={ref}
      className={styles.section}
      aria-labelledby={id}
      initial="hidden"
      animate={revealed ? 'visible' : 'hidden'}
      variants={fadeUp}
    >
      <SpotlightCard className={styles.card}>
        <div className={styles.glow} aria-hidden="true" />
        <div>
          <h2 id={id} className={styles.title}>
            {title}
          </h2>
          <p className={styles.text}>{text}</p>
        </div>
        <div className={styles.actions}>
          <CtaLink to={primary.to}>{primary.label}</CtaLink>
          <PillLink to={secondary.to}>{secondary.label}</PillLink>
        </div>
      </SpotlightCard>
    </m.section>
  )
}

function Accent({ children }: { children: ReactNode }) {
  return <span className={styles.accent}>{children}</span>
}

CtaBanner.Accent = Accent
