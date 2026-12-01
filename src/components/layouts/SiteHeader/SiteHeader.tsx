import { useEffect, useId, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { NAV_ITEMS } from '@/constants/navigation'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { cn } from '@/utils/cn'
import styles from './SiteHeader.module.css'

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false)
  const menuId = useId()
  const close = () => setIsOpen(false)

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Link to={ROUTES.home} className={styles.greeting} onClick={close}>
          <span className={styles.dot} aria-hidden="true" />
          Hey, I’m {SITE.fullName}
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={isOpen}
          aria-controls={menuId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="visually-hidden">{isOpen ? 'Close menu' : 'Open menu'}</span>
          <span className={cn(styles.burger, isOpen && styles.burgerOpen)} aria-hidden="true" />
        </button>
      </div>

      <nav id={menuId} aria-label="Primary" className={cn(styles.nav, isOpen && styles.navOpen)}>
        <ul className={styles.links}>
          {NAV_ITEMS.map((item) => (
            <li key={item.to} className={styles.item}>
              <NavLink
                to={item.to}
                onClick={close}
                className={({ isActive }) => cn(styles.link, isActive && styles.active)}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
