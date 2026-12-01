import type { ComponentType } from 'react'
import { Container, MailIcon, MapPinIcon, PhoneIcon, PillLink, type IconProps } from '@/components/ui'
import { DIRECTORY_ITEMS } from '@/constants/navigation'
import { SITE } from '@/constants/site'
import styles from './SiteFooter.module.css'

interface ContactItem {
  label: string
  value: string
  href?: string
  Icon: ComponentType<IconProps>
}

const CONTACT_ITEMS: ContactItem[] = [
  { label: 'Email', value: SITE.contact.email, href: `mailto:${SITE.contact.email}`, Icon: MailIcon },
  { label: 'Location', value: SITE.contact.location, Icon: MapPinIcon },
  { label: 'Phone', value: SITE.contact.phoneDisplay, href: `tel:${SITE.contact.phoneHref}`, Icon: PhoneIcon },
]

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.arches} aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} className={styles.arch} />
        ))}
      </div>
      <Container className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <p className={styles.name}>{SITE.fullName}</p>
            <p className={styles.bio}>{SITE.bio}</p>
            <ul className={styles.specialties}>
              {SITE.specialties.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <nav className={styles.directory} aria-labelledby="footer-directory">
            <h2 id="footer-directory" className={styles.directoryLabel}>
              Directory
            </h2>
            <ul className={styles.directoryList}>
              {DIRECTORY_ITEMS.map((item) => (
                <li key={item.label}>
                  <PillLink to={item.to}>{item.label}</PillLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <dl className={styles.contacts}>
          {CONTACT_ITEMS.map(({ label, value, href, Icon }) => (
            <div key={label} className={styles.contact}>
              <dt className={styles.contactLabel}>{label}</dt>
              <dd className={styles.contactValue}>
                {href ? (
                  <a href={href} className={styles.contactLink}>
                    {value}
                    <Icon size={18} />
                  </a>
                ) : (
                  <span className={styles.contactLink}>
                    {value}
                    <Icon size={18} />
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </footer>
  )
}
