import { m } from 'motion/react'
import { cn } from '@/utils/cn'
import { EASE } from '../../constants'
import styles from './Monogram.module.css'

export interface MonogramProps {
  text: string
  className?: string
}

/** Oversized, barely-there letterform behind the signature, with a slow light sweep across its edges. */
export function Monogram({ text, className }: MonogramProps) {
  return (
    <m.span
      aria-hidden="true"
      className={cn(styles.monogram, className)}
      data-text={text}
      initial={{ opacity: 0, scale: 1.08 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.8, ease: EASE.outExpo }}
    >
      {text}
    </m.span>
  )
}
