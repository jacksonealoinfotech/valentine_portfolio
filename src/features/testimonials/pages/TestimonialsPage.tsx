import { CtaBanner, TimelineGroup } from '@/components/common'
import { Container } from '@/components/ui'
import { ClientEntry } from '../components/ClientEntry'
import { GigGrid } from '../components/GigGrid'
import { TestimonialsHero } from '../components/TestimonialsHero'
import { TESTIMONIALS } from '../data/testimonials'
import styles from './TestimonialsPage.module.css'

export default function TestimonialsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.ambient} aria-hidden="true" />

      <Container className={styles.content}>
        <TestimonialsHero content={TESTIMONIALS} />

        <div className={styles.timeline}>
          <TimelineGroup title={TESTIMONIALS.clientsGroup.title} description={TESTIMONIALS.clientsGroup.description}>
            {TESTIMONIALS.clients.map((client) => (
              <ClientEntry key={client.id} client={client} />
            ))}
          </TimelineGroup>
          <TimelineGroup title={TESTIMONIALS.gigsGroup.title} titleStyle="light">
            <GigGrid gigs={TESTIMONIALS.gigs} />
          </TimelineGroup>
        </div>

        <CtaBanner
          id="testimonials-cta-title"
          title={
            <>
              Have a project in mind? <CtaBanner.Accent>Let’s make it next.</CtaBanner.Accent>
            </>
          }
          text="Open to full-time roles and freelance projects."
        />
      </Container>
    </div>
  )
}
