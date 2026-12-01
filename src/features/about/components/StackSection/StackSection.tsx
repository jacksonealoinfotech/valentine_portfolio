import { m } from 'motion/react'
import type { ComponentType } from 'react'
import { CheckIcon, LayersIcon, SearchIcon, SpotlightCard, TargetIcon, type IconProps } from '@/components/ui'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/utils/cn'
import { fadeUp, stagger } from '@/utils/motion'
import type { AboutContent, StackCard } from '../../types'
import { SectionHeading } from '../SectionHeading'
import styles from './StackSection.module.css'

const ICONS: Record<StackCard['icon'], ComponentType<IconProps>> = {
  research: SearchIcon,
  strategy: TargetIcon,
  tools: LayersIcon,
}

/** Three capability cards: glass surfaces with a pointer spotlight, rising in a staggered wave. */
export function StackSection({ stack }: { stack: AboutContent['stack'] }) {
  const { ref, revealed } = useReveal<HTMLElement>(0.15)

  return (
    <m.section
      ref={ref}
      className={styles.section}
      aria-labelledby="stack-title"
      initial="hidden"
      animate={revealed ? 'visible' : 'hidden'}
      variants={stagger(0.12)}
    >
      <SectionHeading id="stack-title" eyebrow="Capabilities" title={stack.title} subtitle={stack.subtitle} />

      <m.ul className={styles.cards} variants={stagger(0.12, 0.15)}>
        {stack.cards.map((card) => {
          const Icon = ICONS[card.icon]
          return (
            <m.li key={card.title} variants={fadeUp} className={styles.cell}>
              <SpotlightCard tone={card.tone} className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={cn(styles.iconTile, styles[card.tone])}>
                    <Icon size={20} />
                  </span>
                  <span className={styles.eyebrow}>{card.eyebrow}</span>
                </div>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardText}>{card.description}</p>
                <ul className={cn(styles.items, styles[card.tone])}>
                  {card.items.map((item) => (
                    <li key={item}>
                      <CheckIcon size={14} strokeWidth={2.25} className={styles.check} />
                      {item}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </m.li>
          )
        })}
      </m.ul>
    </m.section>
  )
}
