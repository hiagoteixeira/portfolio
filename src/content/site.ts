/**
 * Todo o conteúdo do site fica aqui.
 * Edite este arquivo para trocar textos, links, projetos e experiências —
 * os componentes só leem estes dados.
 */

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

export const site = {
  name: "Hiago Teixeira",
  firstName: "Hiago",
  role: "Desenvolvedor Full Stack",
  location: "Lajinha - MG",
  url: "https://seu-dominio.com", // TODO: domínio final (usado em SEO)
  /** Foto do topo. Sem foto, mostra as iniciais. */
  avatar: "/images/perfil.jpg" as string | undefined,
  /** Foto da seção "Sobre mim". Deixe undefined para esconder. */
  aboutPhoto: "/images/sobre.jpg" as string | undefined,

  /** Aparece como "pílula" no topo do hero. Deixe "" para esconder. */
  status: "Aberto a novas oportunidades",

  headline: [
    "Desenvolvedor Full Stack com mais de 5 anos de experiência, tendo PHP e Laravel como base.",
    "Construo APIs REST, integrações com WhatsApp, laboratórios e provedores externos, e ajudo a estabilizar sistemas legados.",
  ],

  email: "hiago.lst@gmail.com",

  socials: [
    { label: "GitHub", href: "https://github.com/hiagoteixeira", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/hiagoteixeira/", icon: "linkedin" },
    // TODO: descomentar quando for divulgar o Instagram
    // { label: "Instagram", href: "https://www.instagram.com/seu-usuario", icon: "instagram" },
  ] satisfies Social[] as Social[],

  about: [
    "Sou desenvolvedor Full Stack há mais de 5 anos, sempre em times remotos e ágeis (Scrum/Kanban), lado a lado com Produto e Suporte. Meu foco é o back-end com PHP e Laravel em aplicações de produção, mas também trabalho com Node.js, Python e Java, e com front-end em Blade, React e Vue.",
    "Gosto de pegar sistemas difíceis — legados instáveis, integrações com terceiros, processos manuais — e transformá-los em algo confiável e fácil de manter. Hoje uso o Claude Code como principal ferramenta no dia a dia, e já usei Cursor, GitHub Copilot e Google Antigravity.",
  ],

  skills: [
    "PHP",
    "Laravel",
    "APIs REST",
    "Node.js",
    "Nest.js",
    "Adonis",
    "Python",
    "Java",
    "Spring Boot",
    "JavaScript",
    "React",
    "Vue",
    "Blade",
    "jQuery",
    "MySQL",
    "PostgreSQL",
    "Docker",
    "AWS",
    "CI/CD",
    "PHPUnit",
    "Cypress",
  ],

  education: [
    {
      title: "Bacharel em Ciência da Computação",
      place: "Centro Universitário de Brasília (UniCEUB)",
      period: "2015 — 2018",
    },
  ],

  languages: ["Inglês intermediário (comunicação e compreensão de conversas)"],

  /** Deixe a lista vazia para esconder o card "O que estou estudando agora". */
  studying: {
    intro: "O que estou estudando agora:",
    items: [] as string[], // TODO: ex.: "Arquitetura de software", "IA aplicada a produtos"
  },

  projects: [
    {
      name: "API de integração com laboratórios",
      context: "Versatec",
      description:
        "API REST que permite a laboratórios e provedores externos sincronizarem automaticamente resultados de consultas e exames com a plataforma Versa, eliminando o trabalho manual repetitivo dos provedores.",
      tags: ["PHP", "Laravel", "APIs REST", "MySQL"],
    },
    {
      name: "API de Assinatura Digital",
      context: "Versatec",
      description:
        "Assinatura digital com carimbo do tempo para atender a requisitos de certificação. Eliminou a dependência de um serviço externo caro e reduziu custos operacionais.",
      tags: ["PHP", "Laravel", "Java"],
    },
    {
      name: "Mensageria via WhatsApp",
      context: "Versatec",
      description: "Módulo de mensageria próprio que notifica os cidadãos diretamente pelo WhatsApp.",
      tags: ["PHP", "Laravel", "WhatsApp"],
    },
    {
      name: "Sistema de Gerenciamento de Estoque (IMS)",
      context: "Micron",
      description:
        "Controle completo de ativos de alto valor (ONUs, roteadores), com localização, uso e atribuição a técnicos em tempo real, integrado ao ERP e ao app dos técnicos de campo.",
      tags: ["PHP", "Laravel", "Docker"],
    },
    {
      name: "API de cálculos financeiros",
      context: "Goápice",
      description:
        "API em Python que processa dados financeiros e gera relatórios como a DRE para o sistema legado, que a consome via REST. Os clientes também podem pedir os relatórios pelo WhatsApp.",
      tags: ["Python", "APIs REST", "WhatsApp"],
    },
  ] satisfies Project[] as Project[],

  /** Deixe a lista vazia para esconder a seção de artigos. */
  articles: [] as Article[],

  experience: [
    {
      company: "Versatec",
      location: "Remoto",
      skills: ["PHP", "Laravel", "Java", "Spring Boot", "MySQL", "Docker", "React", "Vue", "Blade", "PHPUnit", "Cypress", "Jasper"],
      roles: [
        {
          title: "Full Stack Developer",
          period: "04/2024 — atual",
          bullets: [
            "Projetei e desenvolvi uma API REST para laboratórios e provedores externos sincronizarem automaticamente os resultados (consultas e exames) com a plataforma Versa, eliminando o trabalho manual repetitivo dos provedores.",
            "Fui coautor e implementei uma API de Assinatura Digital com carimbo do tempo para atender aos requisitos de certificação. Ela eliminou a dependência de um serviço externo dispendioso e reduziu os custos operacionais.",
            "Desenvolvi e implantei um módulo de mensageria proprietário que notifica os cidadãos diretamente via WhatsApp.",
            "Otimizei a performance e garanti a estabilidade com correções direcionadas de bugs e refatoração de módulos-chave do sistema legado.",
            "Desenvolvi telas de front-end com Blade, React e Vue.",
          ],
        },
      ],
    },
    {
      company: "Superlógica Tecnologias",
      location: "Remoto",
      skills: ["PHP", "Laravel", "JavaScript", "MySQL", "jQuery", "Docker", "PHPUnit"],
      roles: [
        {
          title: "Back End Developer",
          period: "01/2023 — 02/2024",
          bullets: [
            "Resolvi bugs críticos e fiz a manutenção rotineira de plataformas centrais em Laravel.",
            "Colaborei de forma contínua com as equipes de Produto e Suporte na garantia de qualidade (QA).",
            "Participei das cerimônias ágeis (Scrum/Kanban).",
          ],
        },
      ],
    },
    {
      company: "Goápice",
      location: "Remoto",
      skills: ["PHP", "Laravel", "Node.js", "Python", "Adonis", "Nest.js", "AWS", "Docker", "React"],
      roles: [
        {
          title: "Full Stack Developer",
          period: "06/2021 — 01/2023",
          bullets: [
            "Fui coautor de uma API em Python que processa e calcula dados financeiros para gerar relatórios financeiros (ex.: DRE) para o sistema legado, que a consome via REST.",
            "Projetei e desenvolvi uma integração que permite aos clientes solicitar e receber relatórios financeiros diretamente via WhatsApp.",
            "Fiz parte da equipe de sustentação da plataforma legada central, reduzindo a incidência de bugs e restaurando a usabilidade essencial. Isso permitiu que o negócio deslocasse o foco da manutenção urgente para novas soluções estratégicas.",
            "Desenvolvi telas de front-end com React.",
          ],
        },
      ],
    },
    {
      company: "Micron",
      location: "Ibatiba - ES",
      skills: ["PHP", "Laravel", "JavaScript", "Docker", "Python"],
      roles: [
        {
          title: "Full Stack Developer",
          period: "09/2020 — 06/2021",
          bullets: [
            "Fui autor e liderei a implementação de um Sistema de Gerenciamento de Estoque (IMS), integrando-o via REST ao ERP interno e ao aplicativo móvel usado pelos técnicos em campo.",
            "Estabeleci um ciclo de controle completo para ativos de alto valor (ONUs, roteadores), rastreando a localização, o uso e a atribuição a técnicos em tempo real.",
            "O IMS gerou economia ao solucionar problemas recorrentes e caros ligados à perda de equipamentos, incluindo furto e retenção não contabilizada por clientes.",
          ],
        },
      ],
    },
  ] satisfies Experience[] as Experience[],
};

export type Site = typeof site;
