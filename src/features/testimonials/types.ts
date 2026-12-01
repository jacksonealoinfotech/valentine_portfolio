import type { TimelineAccent } from '@/components/common'
import type { QuotePerson } from '@/components/common'

export type Person = QuotePerson

export interface Quote {
  text: string
  author?: Person
}

export interface ClientTestimonial {
  id: string
  index: string
  title: string
  role: string
  accent: TimelineAccent
  rating: number
  quotes: Quote[]
  link?: { label: string; to: string }
}

export interface GigFeedback {
  id: string
  title: string
  rating: number
  quote: string
  author: Person
}

export interface TestimonialsContent {
  title: { lead: string; plain: string; accent: string }
  subtitle: string
  intro: string
  clientsGroup: { title: string; description: string }
  clients: ClientTestimonial[]
  gigsGroup: { title: string }
  gigs: GigFeedback[]
}
