import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { DashList, QuoteCard, TimelineEntry } from '@/components/common'
import { ArrowUpRightIcon, SpotlightCard, StarRating, type SpotlightTone } from '@/components/ui'
import type { ClientTestimonial } from '../../types'
import styles from './ClientEntry.module.css'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

const TONE: Partial<Record<ClientTestimonial['accent'], SpotlightTone>> = {
  lime: 'lime',
  ember: 'ember',
  lavender: 'lavender',
}

/**
 * A client's testimonials. Attributed quotes become individual quote cards; an unattributed set
 * (e.g. points from one founder conversation) stays together as one card.
 */
export function ClientEntry({ client }: { client: ClientTestimonial }) {
  const attributed = client.quotes.every((quote) => quote.author)
  const tone = TONE[client.accent] ?? 'lime'

  return (
    <TimelineEntry
      accent={client.accent}
      title={`${client.index}. ${client.title}`}
      subtitle={client.role}
      aside={<StarRating value={client.rating} showValue delay={350} />}
    >
      {attributed ? (
        <div className={styles.grid}>
          {client.quotes.map((quote, index) => (
            <div key={quote.text} data-reveal="up" style={delay(300 + index * 140)}>
              <SpotlightCard tone={tone} surface="flat" className={styles.card}>
                <QuoteCard text={quote.text} author={quote.author} />
              </SpotlightCard>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.single} data-reveal="up" style={delay(300)}>
          <SpotlightCard tone={tone} surface="flat" className={styles.card}>
            <span className={styles.mark} aria-hidden="true">
              “
            </span>
            <DashList items={client.quotes.map((quote) => quote.text)} startDelay={380} />
          </SpotlightCard>
        </div>
      )}

      {client.link && (
        <Link to={client.link.to} className={styles.link} data-reveal="up" style={delay(700)}>
          <span className={styles.linkHint}>See it in context</span>
          {client.link.label}
          <ArrowUpRightIcon size={16} strokeWidth={2} className={styles.linkIcon} />
        </Link>
      )}
    </TimelineEntry>
  )
}
