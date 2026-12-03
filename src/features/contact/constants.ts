/** Copy for the contact screen. Edit wording here, not in components. */
export const CONTACT_COPY = {
  eyebrow: 'Open to full-time roles & freelance',
  title: 'Let’s',
  accent: 'connect.',
  intro:
    'Whether it’s a full-time role, a freelance project, or simply a conversation about design — my inbox is always open.',
  presenceTitle: 'Resume',
  presenceHint: 'Brand Designer · PDF',
  testimonials: {
    eyebrow: 'Social proof',
    title: 'Read what clients say',
    text: 'Feedback from teams and founders I’ve worked with.',
  },
} as const

export const RESUME_ACTIONS = [
  { key: 'view', label: 'View resume', hint: 'Opens in a new tab' },
  { key: 'download', label: 'Download resume', hint: 'Save the PDF' },
] as const
