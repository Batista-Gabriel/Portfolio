// ============================================================
// TYPES — Portfólio Neo-Brutalista
// ============================================================

export type PortfolioMode = "todos" | "web" | "sistemas";
export type Theme = "light" | "dark";
export type SkillCategory = "geral" | "web" | "sistemas";

export interface Skill {
  slug: string;
  label: string;
  category: SkillCategory;
  interactive: boolean;
  yearsOfExp?: number;
}

export type ProjectCategory = "web" | "sistemas";

// Descrição pode ser string simples ou multilíngue
export type LocalizedString = string | { pt: string; en: string; es: string };

export interface Project {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
  category: ProjectCategory;
  techs: string[];
  thumbnail: string;
  mediaType?: "image" | "video" | "gif";
  link?: string;
}

export interface ModeConfig {
  label: string;
  heroTitle: string;
  heroSubtitle: string;
  skillsTitle: string;
  sectionTagline: string;
  contactHeading: string;
  accentColor: string;
  accentTextColor: string;
}

export type ModeConfigMap = Record<PortfolioMode, ModeConfig>;
