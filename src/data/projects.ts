import type { Project } from "@/types";

export const projects: Project[] = [
  // ─── WEB ──────────────────────────────────────────────────

  {
    id: "site-de-casamento",
    title: {
      pt: "Site de Casamento",
      en: "Wedding Website",
      es: "Sitio de Bodas",
    },
    description: {
      pt: "Site de casamento com API própria, integração com ASAAS, área de presentes e animações para contar nossa história.",
      en: "Wedding website with a custom API, ASAAS payment integration, gift registry, and animations to tell our story.",
      es: "Sitio de bodas con API propia, integración con ASAAS, lista de regalos y animaciones para contar nuestra historia.",
    },
    category: "web",
    techs: ["vue", "typescript", "restapi", "mongodb", "docker"],
    thumbnail: "images/Casamento.gif",
    mediaType: "gif",
    link: "https://giulliaegabriel.com.br",
  },

  {
    id: "fvc",
    title: {
      pt: "Faculdade Vitória em Cristo",
      en: "Faculdade Vitória em Cristo",
      es: "Faculdade Vitória em Cristo",
    },
    description: {
      pt: "Plataforma institucional da Faculdade Vitória em Cristo com páginas de cursos, graduação e área comercial.",
      en: "Institutional platform for Faculdade Vitória em Cristo featuring course pages, undergraduate programs, and a commercial area.",
      es: "Plataforma institucional de la Faculdade Vitória em Cristo con páginas de cursos, programas de grado y área comercial.",
    },
    category: "web",
    techs: ["wordpress"],
    thumbnail: "images/FVC.gif",
    mediaType: "gif",
    link: "https://faculdadevitoriaemcristo.edu.br",
  },

  {
    id: "papirant",
    title: {
      pt: "O Papirant",
      en: "O Papirant",
      es: "O Papirant",
    },
    description: {
      pt: "Landing page para venda de curso preparatório militar, focada em conversão e apresentação clara do conteúdo.",
      en: "Landing page for a military preparatory course, focused on conversion and clear content presentation.",
      es: "Landing page para la venta de un curso preparatorio militar, enfocada en conversión y presentación clara del contenido.",
    },
    category: "web",
    techs: ["wordpress"],
    thumbnail: "images/Papirant.gif",
    mediaType: "gif",
    link: "https://portugues.opapirant.com",
  },

  {
    id: "trivia-fvc",
    title: {
      pt: "Trívia FVC",
      en: "FVC Trivia",
      es: "Trivia FVC",
    },
    description: {
      pt: "Quiz bíblico interativo desenvolvido para a Faculdade Vitória em Cristo com perguntas, pontuação e experiência dinâmica.",
      en: "Interactive biblical quiz developed for Faculdade Vitória em Cristo with questions, scoring, and a dynamic experience.",
      es: "Quiz bíblico interactivo desarrollado para la Faculdade Vitória em Cristo con preguntas, puntuación y experiencia dinámica.",
    },
    category: "web",
    techs: ["wordpress", "javascript"],
    thumbnail: "images/trivia.gif",
    mediaType: "gif",
    link: "https://trivia.faculdadevitoriaemcristo.edu.br",
  },

  // ─── SISTEMAS ─────────────────────────────────────────────

  {
    id: "admin",
    title: {
      pt: "Sistema Administrativo",
      en: "Admin System",
      es: "Sistema Administrativo",
    },
    description: {
      pt: "Sistema administrativo para gestão do site de casamento com API, controle de convidados, presentes e gerenciamento de convites.",
      en: "Administrative system for managing the wedding website, including API, guest control, gift registry, and invitation management.",
      es: "Sistema administrativo para la gestión del sitio de bodas con API, control de invitados, lista de regalos y gestión de invitaciones.",
    },
    category: "sistemas",
    techs: ["vue", "typescript", "nodejs", "restapi", "docker"],
    thumbnail: "images/admin.gif",
    mediaType: "gif",
  },

  {
    id: "lancamento-de-notas",
    title: {
      pt: "Lançamento de Notas",
      en: "Grade Entry Automation",
      es: "Carga de Calificaciones",
    },
    description: {
      pt: "Automação para salvar as avaliações dos alunos da graduação da Faculdade Vitória em Cristo. Cerca de 4 mil notas inseridas no sistema JACAD em menos de 10 minutos.",
      en: "Automation to save undergraduate student grades at Faculdade Vitória em Cristo — around 4,000 entries into the JACAD system in under 10 minutes.",
      es: "Automatización para guardar las evaluaciones de los alumnos de grado de la Faculdade Vitória em Cristo. Cerca de 4.000 notas ingresadas en el sistema JACAD en menos de 10 minutos.",
    },
    category: "sistemas",
    techs: ["puppeteer", "typescript", "nodejs", "restapi"],
    thumbnail: "images/Generic.gif",
    mediaType: "gif",
  },

  {
    id: "alunos-ingressantes",
    title: {
      pt: "Onboarding de Alunos",
      en: "Student Onboarding",
      es: "Incorporación de Alumnos",
    },
    description: {
      pt: "No início de cada semestre, as contas de e-mail e biblioteca são geradas automaticamente para os alunos do primeiro período assim que são cadastrados.",
      en: "At the start of each semester, email and library accounts are automatically created for first-year students as soon as they are registered.",
      es: "Al inicio de cada semestre, las cuentas de correo y biblioteca se generan automáticamente para los alumnos de primer período en cuanto son registrados.",
    },
    category: "sistemas",
    techs: ["puppeteer", "nodejs", "gcp"],
    thumbnail: "images/Generic.gif",
    mediaType: "gif",
  },

  {
    id: "upload-aulas",
    title: {
      pt: "Upload Automatizado de Aulas",
      en: "Automated Class Upload",
      es: "Carga Automatizada de Clases",
    },
    description: {
      pt: "Automação que insere as aulas gravadas ao vivo nas salas de aula da plataforma EAD.",
      en: "Automation that inserts live-recorded classes into the e-learning platform classrooms.",
      es: "Automatización que inserta las clases grabadas en vivo en las aulas de la plataforma de educación a distancia.",
    },
    category: "sistemas",
    techs: ["puppeteer", "nodejs", "gcp"],
    thumbnail: "images/Generic.gif",
    mediaType: "gif",
  },

  {
    id: "automacao-notificacoes",
    title: {
      pt: "Automação de Notificações",
      en: "Notification Automation",
      es: "Automatización de Notificaciones",
    },
    description: {
      pt: "Integrações e fluxos automatizados para leads, vendas e inadimplência, com persistência em planilhas e notificações via WhatsApp.",
      en: "Automated integrations and flows for leads, sales, and overdue payments, with spreadsheet persistence and WhatsApp notifications.",
      es: "Integraciones y flujos automatizados para leads, ventas e impagos, con persistencia en hojas de cálculo y notificaciones por WhatsApp.",
    },
    category: "sistemas",
    techs: ["puppeteer", "nodejs", "gcp"],
    thumbnail: "images/Generic.gif",
    mediaType: "gif",
  },

  {
    id: "gerador-os",
    title: {
      pt: "Gerador de Ordem de Serviço",
      en: "Service Order Generator",
      es: "Generador de Órdenes de Servicio",
    },
    description: {
      pt: "Automatização para gerar ordens de serviço em lote para O Mágico da Limpeza, reduzindo o tempo de execução da tarefa em cerca de 95%.",
      en: "Batch service order generation automation for The Cleaning Wizard, reducing task execution time by approximately 95%.",
      es: "Automatización para generar órdenes de servicio en lote para El Mago de la Limpieza, reduciendo el tiempo de ejecución de la tarea en aproximadamente un 95%.",
    },
    category: "sistemas",
    techs: ["puppeteer", "nodejs", "gcp"],
    thumbnail: "images/Generic.gif",
    mediaType: "gif",
  },

  {
    id: "video-tracker",
    title: {
      pt: "Rastreador de Vídeos",
      en: "Video Tracker",
      es: "Rastreador de Videos",
    },
    description: {
      pt: "Programa para calcular a duração total dos vídeos de um diretório e salvar o resultado em planilha.",
      en: "Program that calculates the total duration of videos in a directory and saves the results to a spreadsheet.",
      es: "Programa para calcular la duración total de los videos de un directorio y guardar el resultado en una hoja de cálculo.",
    },
    category: "sistemas",
    techs: ["python", "gcp"],
    thumbnail: "images/Generic.gif",
    mediaType: "gif",
  },

  // ─── EM BREVE ─────────────────────────────────────────────
  
  {
    id: "magico-da-limpeza",
    title: {
      pt: "O Mágico da Limpeza",
      en: "O Mágico da Limpeza",
      es: "O Mágico da Limpeza",
    },
    description: {
      pt: "Em construção.",
      en: "Work in progress.",
      es: "En construcción.",
    },
    category: "web",
    techs: ["wordpress"],
    thumbnail: "images/felix.gif",
    mediaType: "gif",
  },
];
