import { TimelineGroup } from '@/components/common'
import { Container } from '@/components/ui'
import { AboutCta } from '../components/AboutCta'
import { AboutHero } from '../components/AboutHero'
import { CompetenciesSection } from '../components/CompetenciesSection'
import { ExperienceEntry } from '../components/ExperienceEntry'
import { ResearchProjectEntry } from '../components/ResearchProjectEntry'
import { StackSection } from '../components/StackSection'
import { ABOUT } from '../data/about'
import styles from './AboutPage.module.css'

export default function AboutPage() {
  return (
    <div className={styles.page}>
      {/* Ambient light behind the hero: lime upper-left, ember upper-right. */}
      <div className={styles.ambient} aria-hidden="true" />

      <Container className={styles.content}>
        <AboutHero content={ABOUT} />

        <div className={styles.timeline}>
          {ABOUT.groups.map((group) => (
            <TimelineGroup key={group.id} title={group.title} description={group.description}>
              {group.entries.map((experience) => (
                <ExperienceEntry key={experience.id} experience={experience} />
              ))}
            </TimelineGroup>
          ))}
          <TimelineGroup title={ABOUT.research.title} description={ABOUT.research.description}>
            <ResearchProjectEntry project={ABOUT.research.project} />
          </TimelineGroup>
        </div>

        <StackSection stack={ABOUT.stack} />
        <CompetenciesSection competencies={ABOUT.competencies} tools={ABOUT.tools} education={ABOUT.education} />
        <AboutCta />
      </Container>
    </div>
  )
}
