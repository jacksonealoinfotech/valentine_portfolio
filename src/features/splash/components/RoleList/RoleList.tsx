import { m } from 'motion/react'
import { Fragment } from 'react'
import { EASE } from '../../constants'
import styles from './RoleList.module.css'

export interface RoleListProps {
  roles: readonly string[]
  /** How many separator dots are lit (0..roles.length - 1). */
  litDots: number
}

const list = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 12, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: EASE.outExpo } },
}

export function RoleList({ roles, litDots }: RoleListProps) {
  return (
    <m.ul className={styles.list} variants={list} initial="hidden" animate="visible">
      {roles.map((role, index) => {
        const lit = index > 0 && index <= litDots
        return (
          <Fragment key={role}>
            {index > 0 && (
              <m.li aria-hidden="true" className={styles.dotSlot} variants={item}>
                <m.span
                  className={styles.dot}
                  animate={lit ? { scale: [1, 1.6, 1], backgroundColor: '#f2672a' } : { scale: 1, backgroundColor: '#1b1d1c' }}
                  transition={{ duration: 0.6, ease: EASE.outExpo }}
                  style={{ boxShadow: lit ? '0 0 14px rgb(242 103 42 / 0.55)' : 'none' }}
                />
              </m.li>
            )}
            <m.li className={styles.role} variants={item}>
              {role}
            </m.li>
          </Fragment>
        )
      })}
    </m.ul>
  )
}
