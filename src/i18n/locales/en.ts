import type { TranslationSchema } from "../types";

export const en: TranslationSchema = {
  nav: {
    home: "Home",
    about: "About",
    projects: "Projects",
    contact: "Contact",
    ariaLabel: "Main navigation",
    menuLabel: "Navigation menu",
    logoAriaLabel: "Go to top",
  },

  hero: {
    ctaButton: "Get in Touch",
    photoAlt: "Developer photo",
  },

  about: {
    title: "About Me",
    bio: "Full-stack developer passionate about creating solutions that bridge design and technology. With experience in modern front-end with Vue.js and robust back-end with Node.js, I work from pixel to automated process — building products that are both beautiful and efficient. I believe great software comes from clean code, user focus, and consistent delivery.",
    softSkills: [
      "Communication",
      "Problem-solving",
      "Autonomy",
      "Collaboration",
      "Continuous learning",
    ],
    ariaLabel: "About me",
  },

  skills: {
    categories: {
      geral: "General",
      web: "Web",
      sistemas: "Systems",
    },
    filterLabel: "Filtering projects by:",
    clearFilter: "✕ Clear filter",
    ariaFilterLabel: "Active project filter",
  },

  projects: {
    title: "Projects",
    accessLink: "VIEW PROJECT →",
    comingSoon: "COMING SOON →",
    emptyState: "No projects found with this filter.",
    ariaGrid: "Projects grid",
  },

  contact: {
    subtitle: "Send me a message — I reply fast.",
    ariaNav: "Contact links",
  },

  footer: {
    rights: "All rights reserved.",
    modeLabel: "Mode:",
  },

  skillPanel: {
    yearsExp: "yrs of exp.",
    projects: "project(s)",
    relatedTitle: "Projects using this tech:",
    empty: "No projects in this mode with this tech.",
    clearFilter: "Clear filter ✕",
    closeLabel: "Close panel",
  },

  theme: {
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
  },

  modeSelector: {
    ariaLabel: "Portfolio mode",
  },

  modes: {
    todos: {
      label: "All",
      heroTitle: "Turning complex ideas into solid digital experiences",
      heroSubtitle:
        "Full-stack developer bridging visual front-end and intelligent automations to build products that truly work.",
      skillsTitle: "My Skills",
      sectionTagline:
        "I build the complete ecosystem: from pixel to automated process.",
      contactHeading: "Let's talk?",
    },
    web: {
      label: "Web",
      heroTitle: "Building interfaces people actually want to use",
      heroSubtitle:
        "Vue.js and modern front-end specialist. I turn designs into performant, accessible, and scalable code.",
      skillsTitle: "Front-end Stack",
      sectionTagline: "Check out my web projects.",
      contactHeading: "Let's build something together?",
    },
    sistemas: {
      label: "Systems",
      heroTitle: "Automating processes that free up time for what matters",
      heroSubtitle:
        "Automation, integration, and robust back-end specialist. I build systems that scale without headaches.",
      skillsTitle: "Back-end & Infra Stack",
      sectionTagline: "Check out my systems and automation projects.",
      contactHeading: "Have a process to automate?",
    },
  },
};
