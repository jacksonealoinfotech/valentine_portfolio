import type { SITE } from '@/constants/site'

/** Copy for the contact screen. Edit wording here, not in components. */
export const CONTACT_COPY = {
  eyebrow: 'Open to full-time roles & freelance',
  title: 'Let’s',
  accent: 'connect.',
  intro:
    'Whether it’s a full-time role, a freelance project, or simply a conversation about design — my inbox is always open.',
  presenceTitle: 'Digital presence',
  presenceHint: 'Elsewhere on the web',
  testimonials: {
    eyebrow: 'Social proof',
    title: 'Read what clients say',
    text: 'Feedback from teams and founders I’ve worked with.',
  },
} as const

export type PresenceKey = keyof typeof SITE.social

export const PRESENCE: ReadonlyArray<{ key: PresenceKey; label: string; hint: string }> = [
  { key: 'linkedin', label: 'LinkedIn', hint: 'Career & experience' },
  { key: 'instagram', label: 'Instagram', hint: 'Visual work & process' },
  { key: 'resume', label: 'Resume', hint: 'One-page PDF' },
]
