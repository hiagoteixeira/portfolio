import Image from "next/image";
import type { Site } from "@/content";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const card = "h-full rounded-2xl bg-surface p-5 ring-1 ring-line/70";

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2 leading-7 text-ink/80">
      <span aria-hidden className="text-accent">
        ▸
      </span>
      <span>{children}</span>
    </li>
  );
}

export function About({ site }: { site: Site }) {
  const { ui } = site;
  const studying = site.studying.items;

  return (
    <Section id="sobre" title={ui.about.title}>
      <div className="grid items-start gap-8 sm:grid-cols-[1fr_220px]">
        <Reveal>
          <div className="space-y-4 text-lg leading-8 text-ink/85">
            {site.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        {site.aboutPhoto ? (
          <Reveal delay={100}>
            <figure className="relative mx-auto aspect-square w-56 max-w-full overflow-hidden rounded-3xl ring-1 ring-line shadow-[6px_6px_0_0_var(--accent)] sm:w-full sm:rotate-2 sm:transition-transform sm:hover:rotate-0">
              <Image
                src={site.aboutPhoto}
                alt={ui.photoAlt(site.name)}
                fill
                sizes="(min-width: 640px) 220px, 224px"
                className="object-cover"
              />
            </figure>
          </Reveal>
        ) : null}
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        <Reveal className="h-full">
          <div className={card}>
            <h3 className="font-semibold">{ui.about.tools}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {site.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full bg-paper px-3 py-1 font-mono text-xs text-ink/80 ring-1 ring-line/70"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={80} className="h-full">
          <div className={card}>
            <h3 className="font-semibold">{ui.about.education}</h3>
            <ul className="mt-4 space-y-3">
              {site.education.map((item) => (
                <li key={item.title}>
                  <p className="font-medium text-ink/90">{item.title}</p>
                  <p className="text-sm text-muted">
                    {item.place} · <span className="font-mono text-xs">{item.period}</span>
                  </p>
                </li>
              ))}
            </ul>

            {site.languages.length ? (
              <>
                <h3 className="mt-6 font-semibold">{ui.about.languages}</h3>
                <ul className="mt-3 space-y-2">
                  {site.languages.map((language) => (
                    <Bullet key={language}>{language}</Bullet>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </Reveal>

        {studying.length ? (
          <Reveal className="h-full sm:col-span-2">
            <div className={card}>
              <h3 className="font-semibold">{site.studying.intro}</h3>
              <ul className="mt-4 space-y-2">
                {studying.map((item) => (
                  <Bullet key={item}>{item}</Bullet>
                ))}
              </ul>
            </div>
          </Reveal>
        ) : null}
      </div>
    </Section>
  );
}
