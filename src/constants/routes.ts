/** Route paths — reference these instead of hardcoding strings in links. */
export const ROUTES = {
  home: '/',
  projects: '/projects',
  projectDetail: '/projects/:slug',
  about: '/about',
  contact: '/contact',
  testimonials: '/testimonials',
  gallery: '/gallery',
  galleryCollection: '/gallery/:collection',
} as const

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES]

/** Build a concrete URL for a parameterised route. */
export const projectPath = (slug: string) => `/projects/${encodeURIComponent(slug)}`

export const galleryCollectionPath = (slug: string) => `/gallery/${encodeURIComponent(slug)}`
