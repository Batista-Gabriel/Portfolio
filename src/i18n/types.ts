export type Locale = "pt" | "en" | "es";

export interface ModeTranslations {
  label: string;
  heroTitle: string;
  heroSubtitle: string;
  skillsTitle: string;
  sectionTagline: string;
  contactHeading: string;
}

export interface TranslationSchema {
  // ----- NAVBAR -----
  nav: {
    home: string;
    about: string;
    projects: string;
    contact: string;
    ariaLabel: string;
    menuLabel: string;
    logoAriaLabel: string;
  };

  // ----- HERO -----
  hero: {
    ctaButton: string;
    photoAlt: string;
  };

  // ----- ABOUT -----
  about: {
    title: string;
    bio: string;
    softSkills: string[];
    ariaLabel: string;
  };

  // ----- SKILLS -----
  skills: {
    categories: {
      geral: string;
      web: string;
      sistemas: string;
    };
    filterLabel: string; // "Filtrando projetos por:"
    clearFilter: string; // "Limpar filtro"
    ariaFilterLabel: string;
  };

  // ----- PROJECTS -----
  projects: {
    title: string;
    accessLink: string; // "ACESSE AQUI →"
    comingSoon: string; // "EM BREVE →"
    emptyState: string;
    ariaGrid: string;
  };

  // ----- CONTACT -----
  contact: {
    subtitle: string; // "Me manda uma mensagem..."
    ariaNav: string;
  };

  // ----- FOOTER -----
  footer: {
    rights: string; // "Todos os direitos reservados"
    modeLabel: string; // "Modo:"
  };

  // ----- SKILL DETAIL PANEL -----
  skillPanel: {
    yearsExp: string; // "anos de exp."
    projects: string; // "projeto(s)"
    relatedTitle: string; // "Projetos com esta tech:"
    empty: string;
    clearFilter: string;
    closeLabel: string;
  };

  // ----- THEME TOGGLE -----
  theme: {
    toDark: string;
    toLight: string;
  };

  // ----- MODE CONFIG (dinâmico por modo) -----
  modes: {
    todos: ModeTranslations;
    web: ModeTranslations;
    sistemas: ModeTranslations;
  };

  // ----- SEGMENTED CONTROL -----
  modeSelector: {
    ariaLabel: string;
  };
}
