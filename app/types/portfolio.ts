export interface NavLink {
  label: string
  href: string
  isCta?: boolean
}

export interface ActionLink {
  label: string
  href: string
}

export interface SocialLink {
  label: string
  href: string
}

export interface FactItem {
  value: string
  label: string
}

export interface ExpertiseItem {
  id: string
  icon: string
  title: string
  description: string
  tags: string[]
}

export type ProjectVisualKey = 'cms' | 'portal' | 'tenant' | 'commerce'

export interface ProjectItem {
  id: string
  type: string
  title: string
  description: string
  tags: string[]
  visual: ProjectVisualKey
  featured?: boolean
}

export interface ExperienceItem {
  id: string
  period: string
  role: string
  company: string
  summary: string
}

export interface EducationItem {
  label: string
  degree: string
  institution: string
}

export interface PortfolioData {
  site: {
    title: string
    description: string
    brandMark: string
    firstName: string
    initials: string
    fullName: string
  }
  navLinks: NavLink[]
  hero: {
    eyebrow: string
    headingLine1: string
    headingLine2Prefix: string
    headingEmphasis: string
    greeting: string
    copy: string
    primaryCta: ActionLink
    secondaryCta: ActionLink
    social: SocialLink[]
    location: string
  }
  facts: FactItem[]
  about: {
    kicker: string
    headingLines: [string, string]
    photo: {
      src: string
      alt: string
    }
    paragraphs: string[]
    note: string
  }
  expertise: {
    kicker: string
    heading: string
    intro: string
    items: ExpertiseItem[]
  }
  work: {
    kicker: string
    heading: string
    intro: string
    projects: ProjectItem[]
    deployments: {
      badge: string
      heading: string
      description: string
      highlights: string[]
    }
  }
  experience: {
    kicker: string
    heading: string
    intro: string
    timeline: ExperienceItem[]
    education: EducationItem
  }
  contact: {
    kicker: string
    headingLines: [string, string]
    copy: string
    email: ActionLink
    linkedin: ActionLink
    github: ActionLink
  }
}
