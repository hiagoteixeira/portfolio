import type { Site } from "@/content";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function Header({ site }: { site: Site }) {
  const { ui } = site;
  const links = [
    { href: "#projetos", label: ui.nav.projects },
    { href: "#experiencia", label: ui.nav.experience },
    { href: "#sobre", label: ui.nav.about },
    { href: "#contato", label: ui.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-line/60 bg-paper/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-4 px-5">
        <a
          href="#inicio"
          className="group flex items-center gap-2 font-semibold focus-visible:outline-none"
          aria-label={ui.backToTop}
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink font-mono text-sm text-paper transition-transform group-hover:-rotate-6">
            {initials(site.name)}
          </span>
          <span className="hidden sm:inline">{site.firstName}</span>
        </a>

        <nav aria-label={ui.navLabel} className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hidden rounded-full px-3 py-1.5 text-sm text-ink/70 transition-colors hover:bg-surface hover:text-ink sm:inline-block"
            >
              {link.label}
            </a>
          ))}
          <LanguageSwitcher current={site.locale} label={ui.language.label} switchTo={ui.language.switchTo} />
          <ThemeToggle label={ui.theme.label} title={ui.theme.title} />
        </nav>
      </div>
    </header>
  );
}

export { initials };
