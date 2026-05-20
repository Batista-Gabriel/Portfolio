import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "admin",
    title: "Sistema Administrativo",
    description:
      "Sistema administrativo para gestão do site de casamento com API, controle de convidados, presentes e gerenciamento de convites.",
    category: "sistemas",
    techs: ["vue", "typescript", "nodejs", "restapi", "docker"],
    thumbnail: "images/admin.gif",
    mediaType: "gif",
    link: "",
  },
  {
    id: "site-de-casamento",
    title: "Site de Casamento",
    description:
      "Site de casamento com API própria, integração com ASAAS, área de presentes e animações para contar nossa história.",
    category: "web",
    techs: ["vue", "typescript", "restapi", "mongodb", "docker"],
    thumbnail: "images/Casamento.gif",
    mediaType: "gif",
    link: "https://giulliaegabriel.com.br",
  },
  {
    id: "fvc",
    title: "Faculdade Vitória em Cristo",
    description:
      "Plataforma institucional da Faculdade Vitória em Cristo com páginas de cursos, graduação e área comercial.",
    category: "web",
    techs: ["wordpress"],
    thumbnail: "images/FVC.gif",
    mediaType: "gif",
    link: "https://faculdadevitoriaemcristo.edu.br",
  },
  {
    id: "lancamento-de-notas",
    title: "Lançamentos de Notas",
    description:
      "Automação para salvar as avaliações dos alunos da graduação da Faculdade Vitória em Cristo. Cerca de 4 mil notas guardadas no sistema JACAD em menos de 10 minutos.",
    category: "sistemas",
    techs: ["puppeteer", "typescript", "nodejs", "restapi"],
    thumbnail: "images/Generic.gif",
    mediaType: "gif",
    link: "",
  },
  {
    id: "papirant",
    title: "O Papirant",
    description:
      "Landing page para venda de curso preparatório militar, focada em conversão e apresentação clara do conteúdo.",
    category: "web",
    techs: ["wordpress"],
    thumbnail: "images/Papirant.gif",
    mediaType: "gif",
    link: "https://portugues.opapirant.com",
  },
  {
    id: "magico-da-limpeza",
    title: "O Mágico da Limpeza",
    description:
      "Em construção",
    category: "web",
    techs: ["wordpress"],
    thumbnail: "images/felix.gif",
    mediaType: "gif",
    link: "",
  },
  {
    id: "alunos-ingressantes",
    title: "Inicializador de Alunos Ingressantes",
    description:
      "No início de cada semestre, as contas de e-mail e biblioteca são geradas para os alunos do primeiro assim que eles são cadastrados.",
    category: "sistemas",
    techs: ["puppeteer", "nodejs", "gcp"],
    thumbnail: "images/Generic.gif",
    mediaType: "gif",
    link: "",
  },
  {
    id: "trivia-fvc",
    title: "Trívia FVC",
    description:
      "Quiz bíblico interativo desenvolvido para a Faculdade Vitória em Cristo com perguntas, pontuação e experiência dinâmica.",
    category: "web",
    techs: ["wordpress", "css", "javascript"],
    thumbnail: "images/trivia.gif",
    mediaType: "gif",
    link: "https://trivia.faculdadevitoriaemcristo.edu.br",
  },
  {
    id: "carregamento-aulas",
    title: "Carregamento de Aulas na Plataforma",
    description:
      "Automação que insere as aulas gravadas ao vivo nas salas de aula. ",
    category: "sistemas",
    techs: ["puppeteer", "nodejs", "gcp"],
    thumbnail: "images/Generic.gif",
    mediaType: "gif",
    link: "",
  },
  {
    id: "notificação-whatsapp",
    title: "Notificação de WhatsApp",
    description:
      "Criação de integrações e fluxos automatizados para leads, vendas e inadimplência, com persistência em planilhas e notificações via WhatsApp",
    category: "sistemas",
    techs: ["puppeteer", "nodejs", "gcp"],
    thumbnail: "images/Generic.gif",
    mediaType: "gif",
    link: "",
  },
  {
    id: "gerador-os",
    title: "Gerador de Ordem de Serviço",
    description:
      "Automatização para gerar ordens de serviços em lote para a empresa O Mágico da Limpeza. Reduzindo o tempo de execução desta tarefa em cerca de 95%.",
    category: "sistemas",
    techs: ["puppeteer", "nodejs", "gcp"],
    thumbnail: "images/Generic.gif",
    mediaType: "gif",
    link: "",
  },
  {
    id: "video-tracker",
    title: "Vídeo Tracker",
    description:
      "Programa para calcular o tempo dos vídeos e salva em planilha.",
    category: "sistemas",
    techs: ["python", "gcp"],
    thumbnail: "images/Generic.gif",
    mediaType: "gif",
    link: "",
  },
];
