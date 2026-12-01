import type { TimelineAccent } from '@/components/common'

export interface Metric {
  /** e.g. "+43%" — the number counts up. */
  value: string
  label: string
}

export interface Experience {
  id: string
  index: string
  title: string
  role: string
  period: string
  accent: TimelineAccent
  summary?: string
  /** Supports **bold** segments. */
  bullets?: string[]
  skills?: string[]
  deliverables?: string[]
  metrics?: Metric[]
  /** Big single stat with a larger label underneath (e.g. 100% Client Satisfaction). */
  highlight?: Metric
  link?: { label: string; to: string }
}

export interface ResearchProject {
  name: string
  badge: string
  description: string
  activities: string
  tags: string[]
}

export interface StackCard {
  eyebrow: string
  title: string
  description: string
  items: string[]
  tone: 'lime' | 'ember'
  icon: 'research' | 'strategy' | 'tools'
}

export interface AboutContent {
  label: string
  titleLines: [string, string]
  roleLines: string[]
  bio: string
  skills: string[]
  stat: Metric
  groups: { id: string; title: string; description: string; entries: Experience[] }[]
  research: { title: string; description: string; project: ResearchProject }
  stack: { title: string; subtitle: string; cards: StackCard[] }
  competencies: { title: string; items: string[] }[]
  tools: string[]
  education: { title: string; date: string; lines: string[]; current?: boolean }[]
}
