/**
 * Dados que são iguais em todos os idiomas.
 * Os textos de cada idioma ficam em pt.ts e en.ts.
 */
import type { SharedSite } from "./types";

export const shared: SharedSite = {
  name: "Hiago Teixeira",
  firstName: "Hiago",
  url: "https://seu-dominio.com", // TODO: domínio final (usado em SEO)
  email: "hiago.lst@gmail.com",
  avatar: "/images/perfil.jpg",
  aboutPhoto: "/images/sobre.jpg",

  socials: [
    { label: "GitHub", href: "https://github.com/hiagoteixeira", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/hiagoteixeira/", icon: "linkedin" },
    // TODO: descomentar quando for divulgar o Instagram
    // { label: "Instagram", href: "https://www.instagram.com/seu-usuario", icon: "instagram" },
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
};
