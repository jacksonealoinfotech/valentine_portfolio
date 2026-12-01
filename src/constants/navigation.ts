import { ROUTES } from './routes'

export interface NavItem {
  label: string
  to: string
}

/** Primary header navigation. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Project', to: ROUTES.projects },
  { label: 'About', to: ROUTES.about },
  { label: 'Contact', to: ROUTES.contact },
  { label: 'Client Testimonials', to: ROUTES.testimonials },
]

/** Footer "Directory" links. */
export const DIRECTORY_ITEMS: readonly NavItem[] = [
  { label: 'Contacts', to: ROUTES.contact },
  { label: 'About', to: ROUTES.about },
  { label: 'Projects', to: ROUTES.projects },
  { label: 'Client Testimonials', to: ROUTES.testimonials },
]
