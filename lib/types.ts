export type StatusTone = "active" | "development" | "prototype" | "finalist"

export interface Stat {
  value: number
  suffix: string
  label: string
}

export interface TimelineStop {
  title: string
  detail?: string
}

export interface BuildingCard {
  emoji: string
  title: string
  description: string
  stack: string[]
  statusLabel: string
  tone: StatusTone
}

export interface Project {
  name: string
  role: string
  description: string
  tags: string[]
  statusLabel: string
  tone: StatusTone
  badge?: string
  supportedBy?: string
  links?: { label: string; href: string }[]
  featured?: boolean
}

export interface SkillGroup {
  title: string
  skills: string[]
}

export interface ExperienceEntry {
  org: string
  role: string
  period?: string
  description: string
}

export interface Certification {
  institution: string
  area: string
}

export interface CertificationGroup {
  category: string
  items: {
    title: string
    institution: string
    date: string
    details: string
  }[]
}
