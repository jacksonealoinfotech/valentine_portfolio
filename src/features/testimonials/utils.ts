import type { TestimonialsContent } from './types'

/** Headline trust numbers, computed from the testimonials themselves (never hard-coded). */
export function summarize(content: TestimonialsContent) {
  const ratings = [...content.clients.map((c) => c.rating), ...content.gigs.map((g) => g.rating)]
  const average = ratings.reduce((sum, r) => sum + r, 0) / ratings.length
  const reviews = content.clients.reduce((n, c) => n + c.quotes.length, 0) + content.gigs.length

  return {
    average: average.toFixed(1),
    reviews,
    sources: ratings.length,
  }
}
