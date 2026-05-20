// ----- MODO -----
export type PortfolioMode = 'todos' | 'web' | 'sistemas'

// ----- TEMA -----
export type Theme = 'light' | 'dark'

// ----- SKILL -----
export type SkillCategory = 'geral' | 'web' | 'sistemas'

export interface Skill {
  slug: string
  label: string
  category: SkillCategory
  interactive: boolean
  yearsOfExp?: number
}

// ----- PROJECT -----
export type ProjectCategory = 'web' | 'sistemas'

export interface Project {
  id: string
  title: string
  description: string
  category: ProjectCategory
  techs: string[]
  thumbnail: string
  mediaType?: 'image' | 'video' | 'gif'  // default: 'image'
  link?: string                            // opcional — undefined = sem link
}

// ----- MODE CONFIG -----
export interface ModeConfig {
  label: string
  heroTitle: string
  heroSubtitle: string
  skillsTitle: string
  sectionTagline: string
  contactHeading: string
  accentColor: string
  accentTextColor: string
}

export type ModeConfigMap = Record<PortfolioMode, ModeConfig>