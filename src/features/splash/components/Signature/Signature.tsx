import { m, type Variants } from 'motion/react'
import { cn } from '@/utils/cn'
import { EASE } from '../../constants'
import styles from './Signature.module.css'

const ink: Variants = {
  hidden: { opacity: 0, y: '55%', skewX: -8, filter: 'blur(12px)' },
  shown: {
    opacity: 1,
    y: '0%',
    skewX: 0,
    filter: 'blur(0px)',
    transition: {
      y: { type: 'spring', stiffness: 70, damping: 16, mass: 1 },
      skewX: { type: 'spring', stiffness: 70, damping: 16 },
      filter: { duration: 0.9, ease: EASE.outExpo },
      opacity: { duration: 0.45, ease: 'easeOut' },
    },
  },
}

/** Faint ghost that trails behind the ink, reading as motion blur. */
const echo: Variants = {
  hidden: { opacity: 0 },
  shown: {
    opacity: [0, 0.24, 0.08, 0],
    y: ['70%', '20%', '4%', '0%'],
    x: ['0.06em', '0.16em', '0.24em', '0.28em'],
    filter: ['blur(6px)', 'blur(2px)', 'blur(1px)', 'blur(2px)'],
    transition: { duration: 1.4, ease: 'easeOut', delay: 0.06 },
  },
}

interface RevealWordProps {
  text: string
  visible: boolean
  className?: string
}

function RevealWord({ text, visible, className }: RevealWordProps) {
  const state = visible ? 'shown' : 'hidden'
  return (
    <span className={cn(styles.word, className)} aria-hidden="true">
      <m.span className={styles.echo} variants={echo} initial="hidden" animate={state}>
        {text}
      </m.span>
      <m.span className={styles.ink} variants={ink} initial="hidden" animate={state}>
        {text}
      </m.span>
    </span>
  )
}

export interface SignatureProps {
  firstName: string
  lastName: string
  showFirstName: boolean
  showLastName: boolean
  /** Draws the underline flourish — the "signed" moment at 100%. */
  signed: boolean
  className?: string
}

export function Signature({ firstName, lastName, showFirstName, showLastName, signed, className }: SignatureProps) {
  return (
    <h1 className={cn(styles.signature, className)}>
      <span className="visually-hidden">
        {firstName} {lastName}
      </span>
      <RevealWord text={firstName} visible={showFirstName} />
      <RevealWord text={lastName} visible={showLastName} className={styles.last} />

      <svg className={styles.flourish} viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
        <m.path
          d="M8 30 C 120 12, 260 8, 380 18 S 560 30, 592 10"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={signed ? { pathLength: 1, opacity: 0.85 } : { pathLength: 0, opacity: 0 }}
          transition={{ pathLength: { duration: 0.8, ease: EASE.inOut }, opacity: { duration: 0.2 } }}
        />
      </svg>
    </h1>
  )
}
