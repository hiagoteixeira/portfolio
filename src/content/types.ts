import type { Locale } from "@/i18n/config";

export type SocialIcon = "github" | "linkedin" | "instagram" | "mail" | "youtube" | "x";

export type Social = {
  label: string;
  href: string;
  icon: SocialIcon;
};

export type Project = {
  name: string;
  description: string;
  tags: string[];
  /** Onde o projeto foi feito (ex.: nome da empresa). Opcional. */
  context?: string;
  /** Caminho de uma imagem em /public (ex.: "/images/projeto.png"). Opcional. */
  image?: string;
  repo?: string;
  live?: string;
};

export type Article = {
  title: string;
  summary: string;
  /** Formato AAAA-MM-DD */
  date: string;
  href: string;
};

export type Role = {
  title: string;
  period: string;
  bullets: string[];
};

export type Experience = {
  company: string;
  /** Caminho de um logo em /public. Opcional. */
  logo?: string;
  location?: string;
  skills?: string[];
  roles: Role[];
};

export type Education = {
  title: string;
  place: string;
  period: string;
};

/** Textos da interface (títulos, botões, rótulos de acessibilidade). */
export type UiText = {
  skipLink: string;
  nav: { projects: string; experience: string; about: string; contact: string };
  navLabel: string;
  backToTop: string;
  theme: { label: string; title: string };
  language: {
    label: string;
    /** Rótulo de cada opção do seletor, escrito no idioma de destino (ex.: "View in English"). */
    switchTo: Record<Locale, string>;
  };
  hero: { greeting: string; cta: string };
  photoAlt: (name: string) => string;
  technologies: string;
  projects: {
    title: string;
    subtitle: string;
    githubLead: string;
    githubLink: string;
    code: string;
    live: string;
    screenshotAlt: (project: string) => string;
  };
  experience: { title: string; subtitle: string };
  articles: { title: string; subtitle: string };
  about: { title: string; tools: string; education: string; languages: string };
  contact: { title: string; text: string };
  footer: (name: string) => string;
};

/** Dados que não mudam com o idioma. */
export type SharedSite = {
  name: string;
  firstName: string;
  url: string;
  email: string;
  /** Foto do topo. Sem foto, mostra as iniciais. */
  avatar?: string;
  /** Foto da seção "Sobre mim". Deixe undefined para esconder. */
  aboutPhoto?: string;
  socials: Social[];
  skills: string[];
};

export type Site = SharedSite & {
  locale: Locale;
  role: string;
  location: string;
  /** Aparece como "pílula" no topo do hero. Deixe "" para esconder. */
  status: string;
  headline: string[];
  about: string[];
  education: Education[];
  languages: string[];
  /** Deixe a lista vazia para esconder o card "O que estou estudando agora". */
  studying: { intro: string; items: string[] };
  projects: Project[];
  /** Deixe a lista vazia para esconder a seção de artigos. */
  articles: Article[];
  experience: Experience[];
  ui: UiText;
};
