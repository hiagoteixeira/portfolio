import Image from "next/image";
import type { Site } from "@/content";
import { initials } from "./Header";
import { SocialGlyph } from "./Icons";
import { Reveal } from "./Reveal";

export function Hero({ site }: { site: Site }) {
  return (
    <section id="inicio" className="scroll-mt-24 pt-14 pb-10 sm:pt-20">
      <Reveal>
        <div className="flex flex-col-reverse items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            {site.status ? (
              <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1 text-xs font-medium text-ink/80 ring-1 ring-line">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {site.status}
              </p>
            ) : null}

            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              {site.ui.hero.greeting}
              <br />
              <span className="text-accent-deep">{site.firstName}</span>
              <span className="ml-2 inline-block origin-[70%_70%] motion-safe:animate-[wave_2.4s_ease-in-out_1]">
                👋
              </span>
            </h1>

            <p className="mt-3 font-mono text-sm text-muted">
              {site.role} · {site.location}
            </p>
          </div>

          <Avatar site={site} />
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div className="mt-8 max-w-xl space-y-3 text-lg leading-8 text-ink/85">
          {site.headline.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </Reveal>

      <Reveal delay={220}>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {site.ui.hero.cta}
          </a>
          {site.socials.map((social) => (
            <a
              key={social.href}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              className="grid h-10 w-10 place-items-center rounded-full text-ink/75 ring-1 ring-line transition hover:-translate-y-0.5 hover:text-accent-deep hover:ring-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <SocialGlyph icon={social.icon} />
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Avatar({ site }: { site: Site }) {
  const frame =
    "relative h-28 w-28 shrink-0 overflow-hidden rounded-3xl ring-1 ring-line shadow-[6px_6px_0_0_var(--accent)] sm:h-36 sm:w-36";

  if (site.avatar) {
    return (
      <div className={frame}>
        <Image src={site.avatar} alt={site.ui.photoAlt(site.name)} fill sizes="144px" className="object-cover" priority />
      </div>
    );
  }

  return (
    <div className={`${frame} grid place-items-center bg-surface-strong`} aria-hidden>
      <span className="font-mono text-3xl font-bold text-ink/70">{initials(site.name)}</span>
    </div>
  );
}
