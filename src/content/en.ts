/**
 * Conteúdo do site em inglês (tradução de pt.ts).
 * Mantenha as mesmas seções de pt.ts: o TypeScript acusa o que faltar.
 */
import { shared } from "./shared";
import type { Site } from "./types";

export const en: Site = {
  ...shared,
  locale: "en",
  skills: shared.skills.map((skill) => (skill === "APIs REST" ? "REST APIs" : skill)),
  role: "Full Stack Developer",
  location: "Lajinha, MG — Brazil",

  status: "Open to new opportunities",

  headline: [
    "Full Stack Developer with 5+ years of experience, with PHP and Laravel at the core.",
    "I build REST APIs and integrations with WhatsApp, laboratories and external providers, and I help stabilize legacy systems.",
  ],

  about: [
    "I've been a Full Stack Developer for over 5 years, always on remote, agile teams (Scrum/Kanban), working side by side with Product and Support. My focus is back-end development with PHP and Laravel in production applications, but I also work with Node.js, Python and Java, and on the front end with Blade, React and Vue.",
    "I like taking on hard systems — unstable legacy code, third-party integrations, manual processes — and turning them into something reliable and easy to maintain. Today Claude Code is my main day-to-day tool, and I've also used Cursor, GitHub Copilot and Google Antigravity.",
  ],

  education: [
    {
      title: "B.Sc. in Computer Science",
      place: "University Center of Brasília (UniCEUB)",
      period: "2015 — 2018",
    },
  ],

  languages: ["Portuguese — native", "English — intermediate (conversation and listening comprehension)"],

  studying: {
    intro: "What I'm learning right now:",
    items: [], // TODO: e.g. "Software architecture", "AI applied to products"
  },

  projects: [
    {
      name: "Laboratory integration API",
      context: "Versatec",
      description:
        "REST API that lets laboratories and external providers automatically sync appointment and lab test results with the Versa platform, eliminating the providers' repetitive manual work.",
      tags: ["PHP", "Laravel", "REST APIs", "MySQL"],
    },
    {
      name: "Digital Signature API",
      context: "Versatec",
      description:
        "Digital signatures with trusted timestamping to meet certification requirements. It removed the dependency on an expensive external service and cut operating costs.",
      tags: ["PHP", "Laravel", "Java"],
    },
    {
      name: "WhatsApp messaging",
      context: "Versatec",
      description: "In-house messaging module that notifies citizens directly through WhatsApp.",
      tags: ["PHP", "Laravel", "WhatsApp"],
    },
    {
      name: "Inventory Management System (IMS)",
      context: "Micron",
      description:
        "End-to-end tracking of high-value assets (ONUs, routers) — location, usage and assignment to technicians in real time — integrated with the ERP and the field technicians' app.",
      tags: ["PHP", "Laravel", "Docker"],
    },
    {
      name: "Financial calculations API",
      context: "Goápice",
      description:
        "Python API that processes financial data and generates reports such as the income statement for the legacy system, which consumes it over REST. Customers can also request the reports via WhatsApp.",
      tags: ["Python", "REST APIs", "WhatsApp"],
    },
  ],

  articles: [],

  experience: [
    {
      company: "Versatec",
      location: "Remote",
      skills: ["PHP", "Laravel", "Java", "Spring Boot", "MySQL", "Docker", "React", "Vue", "Blade", "PHPUnit", "Cypress", "Jasper"],
      roles: [
        {
          title: "Full Stack Developer",
          period: "04/2024 — present",
          bullets: [
            "Designed and built a REST API that lets laboratories and external providers automatically sync results (appointments and lab tests) with the Versa platform, eliminating the providers' repetitive manual work.",
            "Co-authored and implemented a Digital Signature API with trusted timestamping to meet certification requirements. It removed the dependency on a costly external service and reduced operating costs.",
            "Developed and deployed a proprietary messaging module that notifies citizens directly via WhatsApp.",
            "Improved performance and ensured stability through targeted bug fixes and refactoring of key modules in the legacy system.",
            "Built front-end screens with Blade, React and Vue.",
          ],
        },
      ],
    },
    {
      company: "Superlógica Tecnologias",
      location: "Remote",
      skills: ["PHP", "Laravel", "JavaScript", "MySQL", "jQuery", "Docker", "PHPUnit"],
      roles: [
        {
          title: "Back End Developer",
          period: "01/2023 — 02/2024",
          bullets: [
            "Fixed critical bugs and handled routine maintenance of core Laravel platforms.",
            "Worked continuously with the Product and Support teams on quality assurance (QA).",
            "Took part in agile ceremonies (Scrum/Kanban).",
          ],
        },
      ],
    },
    {
      company: "Goápice",
      location: "Remote",
      skills: ["PHP", "Laravel", "Node.js", "Python", "Adonis", "Nest.js", "AWS", "Docker", "React"],
      roles: [
        {
          title: "Full Stack Developer",
          period: "06/2021 — 01/2023",
          bullets: [
            "Co-authored a Python API that processes and calculates financial data to generate financial reports (e.g. income statements) for the legacy system, which consumes it over REST.",
            "Designed and built an integration that lets customers request and receive financial reports directly via WhatsApp.",
            "Was part of the team sustaining the core legacy platform, reducing bug incidence and restoring essential usability. This let the business shift its focus from urgent maintenance to new strategic solutions.",
            "Built front-end screens with React.",
          ],
        },
      ],
    },
    {
      company: "Micron",
      location: "Ibatiba, ES — Brazil",
      skills: ["PHP", "Laravel", "JavaScript", "Docker", "Python"],
      roles: [
        {
          title: "Full Stack Developer",
          period: "09/2020 — 06/2021",
          bullets: [
            "Authored and led the implementation of an Inventory Management System (IMS), integrating it over REST with the internal ERP and the mobile app used by field technicians.",
            "Established a complete control cycle for high-value assets (ONUs, routers), tracking location, usage and assignment to technicians in real time.",
            "The IMS generated savings by solving recurring, costly problems tied to equipment loss, including theft and unaccounted retention by customers.",
          ],
        },
      ],
    },
  ],

  ui: {
    skipLink: "Skip to content",
    nav: { projects: "Projects", experience: "Experience", about: "About", contact: "Contact" },
    navLabel: "Sections",
    backToTop: "Back to top",
    theme: { label: "Toggle light/dark theme", title: "Toggle theme" },
    language: {
      label: "Language",
      switchTo: { pt: "Ver em português", en: "View in English" },
    },
    hero: { greeting: "Hi, I'm", cta: "Get in touch" },
    photoAlt: (name) => `Photo of ${name}`,
    technologies: "Technologies",
    projects: {
      title: "Projects",
      subtitle: "Some of the systems I've built at work.",
      githubLead: "Personal projects live on",
      githubLink: "my GitHub",
      code: "Code",
      live: "Live",
      screenshotAlt: (project) => `Screenshot of ${project}`,
    },
    experience: { title: "Experience", subtitle: "Where I've been and what I've built." },
    articles: { title: "Articles", subtitle: "Sharing what I learn along the way." },
    about: { title: "About me", tools: "Everyday tools", education: "Education", languages: "Languages" },
    contact: {
      title: "Let's talk",
      text: "Whether it's a job, a project or just to swap ideas — my inbox is open.",
    },
    footer: (name) => `Built by ${name} with Next.js and Tailwind CSS.`,
  },
};
