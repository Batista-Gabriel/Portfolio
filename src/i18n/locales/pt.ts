import type { TranslationSchema } from "../types";

export const pt: TranslationSchema = {
  nav: {
    home: "Início",
    about: "Sobre",
    projects: "Projetos",
    contact: "Contato",
    ariaLabel: "Navegação principal",
    menuLabel: "Menu de navegação",
    logoAriaLabel: "Ir para o início",
  },

  hero: {
    ctaButton: "Entrar em Contato",
    photoAlt: "Foto do desenvolvedor",
  },

  about: {
    title: "Sobre Mim",
    bio: "Desenvolvedor full-stack apaixonado por criar soluções que unem design e tecnologia. Com experiência em front-end moderno com Vue.js e back-end robusto com Node.js, atuo do pixel ao processo automático — construindo produtos que são ao mesmo tempo bonitos e eficientes. Acredito que bom software nasce da combinação de código limpo, atenção ao usuário e entrega consistente.",
    softSkills: [
      "Comunicação",
      "Problem-solving",
      "Autonomia",
      "Colaboração",
      "Aprendizado contínuo",
    ],
    ariaLabel: "Sobre mim",
  },

  skills: {
    categories: {
      geral: "Geral",
      web: "Web",
      sistemas: "Sistemas",
    },
    filterLabel: "Filtrando projetos por:",
    clearFilter: "✕ Limpar filtro",
    ariaFilterLabel: "Filtro de projetos ativo",
  },

  projects: {
    title: "Projetos",
    accessLink: "ACESSE AQUI →",
    comingSoon: "EM BREVE →",
    emptyState: "Nenhum projeto encontrado com esse filtro.",
    ariaGrid: "Grade de projetos",
  },

  contact: {
    subtitle: "Me manda uma mensagem — respondo rápido.",
    ariaNav: "Links de contato",
  },

  footer: {
    rights: "Todos os direitos reservados.",
    modeLabel: "Modo:",
  },

  skillPanel: {
    yearsExp: "anos de exp.",
    projects: "projeto(s)",
    relatedTitle: "Projetos com esta tech:",
    empty: "Nenhum projeto neste modo com essa tech.",
    clearFilter: "Limpar filtro ✕",
    closeLabel: "Fechar painel",
  },

  theme: {
    toDark: "Ativar tema escuro",
    toLight: "Ativar tema claro",
  },

  modeSelector: {
    ariaLabel: "Modo de portfólio",
  },

  modes: {
    todos: {
      label: "Todos",
      heroTitle:
        "Transformando ideias complexas em experiências digitais sólidas",
      heroSubtitle:
        "Desenvolvedor full-stack que une front-end visual e automações inteligentes para construir produtos que funcionam de verdade.",
      skillsTitle: "Minhas Habilidades",
      sectionTagline:
        "Eu crio o ecossistema completo: do pixel ao processo automático.",
      contactHeading: "Bora conversar?",
    },
    web: {
      label: "Web",
      heroTitle: "Criando interfaces que as pessoas realmente querem usar",
      heroSubtitle:
        "Especialista em Vue.js e front-end moderno. Transformo designs em código performático, acessível e escalável.",
      skillsTitle: "Stack Front-end",
      sectionTagline: "Confira meus projetos web.",
      contactHeading: "Vamos construir algo juntos?",
    },
    sistemas: {
      label: "Sistemas",
      heroTitle: "Automatizando processos que liberam tempo para o que importa",
      heroSubtitle:
        "Especialista em automações, integrações e back-end robusto. Construo sistemas que escalam sem dor de cabeça.",
      skillsTitle: "Stack Back-end & Infra",
      sectionTagline: "Confira meus projetos de sistemas e automações.",
      contactHeading: "Tem um processo para automatizar?",
    },
  },
};
