import type { Skill } from "@/types";

export const skills: Skill[] = [
  // ----- GERAL -----
  { slug: "vscodium", label: "VS Code", category: "geral", interactive: false },
  {
    slug: "nodejs",
    label: "Node.js",
    category: "geral",
    interactive: true,
    yearsOfExp: 4,
  },
  {
    slug: "restapi",
    label: "API RESTful",
    category: "geral",
    interactive: true,
    yearsOfExp: 3,
  },
  { slug: "notion", label: "Notion", category: "geral", interactive: false },

  // ----- WEB -----
  {
    slug: "vue",
    label: "Vue 3",
    category: "web",
    interactive: true,
    yearsOfExp: 2,
  },
  {
    slug: "javascript",
    label: "JavaScript",
    category: "web",
    interactive: true,
    yearsOfExp: 4,
  },
  { slug: "css", label: "CSS", category: "web", interactive: false },
  {
    slug: "wordpress",
    label: "WordPress",
    category: "web",
    interactive: true,
    yearsOfExp: 3,
  },
  { slug: "figma", label: "Figma", category: "web", interactive: false },

  // ----- SISTEMAS -----
  {
    slug: "typescript",
    label: "TypeScript",
    category: "geral",
    interactive: true,
    yearsOfExp: 2,
  },
  {
    slug: "python",
    label: "Python",
    category: "sistemas",
    interactive: true,
    yearsOfExp: 2,
  },
  {
    slug: "puppeteer",
    label: "Puppeteer",
    category: "sistemas",
    interactive: true,
    yearsOfExp: 1,
  },
  {
    slug: "gcp",
    label: "GCP",
    category: "sistemas",
    interactive: true,
    yearsOfExp: 1,
  },
  {
    slug: "webhook",
    label: "Webhook",
    category: "sistemas",
    interactive: false,
    yearsOfExp: 2,
  },
  {
    slug: "postgresql",
    label: "PostgreSQL",
    category: "sistemas",
    interactive: false,
    yearsOfExp: 2,
  },
  {
    slug: "mongodb",
    label: "MongoDB",
    category: "sistemas",
    interactive: true,
    yearsOfExp: 1,
  },
  {
    slug: "docker",
    label: "Docker",
    category: "geral",
    interactive: true,
    yearsOfExp: 1,
  },
];
