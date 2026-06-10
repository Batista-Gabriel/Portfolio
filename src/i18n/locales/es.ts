import type { TranslationSchema } from "../types";

export const es: TranslationSchema = {
  nav: {
    home: "Inicio",
    about: "Sobre mí",
    projects: "Proyectos",
    contact: "Contacto",
    ariaLabel: "Navegación principal",
    menuLabel: "Menú de navegación",
    logoAriaLabel: "Ir al inicio",
  },

  hero: {
    ctaButton: "Ponerse en Contacto",
    photoAlt: "Foto del desarrollador",
  },

  about: {
    title: "Sobre Mí",
    bio: "Desarrollador full-stack apasionado por crear soluciones que unen diseño y tecnología. Con experiencia en front-end moderno con Vue.js y back-end robusto con Node.js, trabajo desde el píxel hasta el proceso automatizado — construyendo productos que son a la vez hermosos y eficientes. Creo que el buen software nace de la combinación de código limpio, atención al usuario y entrega consistente.",
    softSkills: [
      "Comunicación",
      "Resolución de problemas",
      "Autonomía",
      "Colaboración",
      "Aprendizaje continuo",
    ],
    ariaLabel: "Sobre mí",
  },

  skills: {
    categories: {
      geral: "General",
      web: "Web",
      sistemas: "Sistemas",
    },
    filterLabel: "Filtrando proyectos por:",
    clearFilter: "✕ Limpiar filtro",
    ariaFilterLabel: "Filtro de proyectos activo",
  },

  projects: {
    title: "Proyectos",
    accessLink: "VER PROYECTO →",
    comingSoon: "PRÓXIMAMENTE →",
    emptyState: "No se encontraron proyectos con este filtro.",
    ariaGrid: "Cuadrícula de proyectos",
  },

  contact: {
    subtitle: "Envíame un mensaje — respondo rápido.",
    ariaNav: "Enlaces de contacto",
  },

  footer: {
    rights: "Todos los derechos reservados.",
    modeLabel: "Modo:",
  },

  skillPanel: {
    yearsExp: "años de exp.",
    projects: "proyecto(s)",
    relatedTitle: "Proyectos con esta tecnología:",
    empty: "No hay proyectos en este modo con esta tecnología.",
    clearFilter: "Limpiar filtro ✕",
    closeLabel: "Cerrar panel",
  },

  theme: {
    toDark: "Activar modo oscuro",
    toLight: "Activar modo claro",
  },

  modeSelector: {
    ariaLabel: "Modo de portafolio",
  },

  modes: {
    todos: {
      label: "Todos",
      heroTitle:
        "Transformando ideas complejas en experiencias digitales sólidas",
      heroSubtitle:
        "Desarrollador full-stack que une front-end visual y automatizaciones inteligentes para construir productos que realmente funcionan.",
      skillsTitle: "Mis Habilidades",
      sectionTagline:
        "Creo el ecosistema completo: del píxel al proceso automatizado.",
      contactHeading: "¿Hablamos?",
    },
    web: {
      label: "Web",
      heroTitle: "Creando interfaces que las personas realmente quieren usar",
      heroSubtitle:
        "Especialista en Vue.js y front-end moderno. Convierto diseños en código performático, accesible y escalable.",
      skillsTitle: "Stack Front-end",
      sectionTagline: "Mira mis proyectos web.",
      contactHeading: "¿Construimos algo juntos?",
    },
    sistemas: {
      label: "Sistemas",
      heroTitle:
        "Automatizando procesos que liberan tiempo para lo que importa",
      heroSubtitle:
        "Especialista en automatizaciones, integraciones y back-end robusto. Construyo sistemas que escalan sin complicaciones.",
      skillsTitle: "Stack Back-end e Infraestructura",
      sectionTagline: "Mira mis proyectos de sistemas y automatizaciones.",
      contactHeading: "¿Tienes un proceso para automatizar?",
    },
  },
};
