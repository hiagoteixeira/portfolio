import Image from "next/image";
import type { Site } from "@/content";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Experience({ site }: { site: Site }) {
  return (
    <Section id="experiencia" title={site.ui.experience.title} subtitle={site.ui.experience.subtitle}>
      <ol className="relative ml-1.5 border-l border-line">
        {site.experience.map((job, i) => (
          <li key={job.company} className="relative pb-10 pl-8 last:pb-0">
            <span
              aria-hidden
              className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-accent ring-4 ring-paper"
            />
            <Reveal delay={i * 60}>
              <div className="flex items-center gap-3">
                {job.logo ? (
                  <Image
                    src={job.logo}
                    alt=""
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-lg object-contain ring-1 ring-line"
                  />
                ) : null}
                <h3 className="text-xl font-semibold">{job.company}</h3>
                {job.location ? <span className="text-sm text-muted">· {job.location}</span> : null}
              </div>

              {job.skills?.length ? (
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={site.ui.technologies}>
                  {job.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted ring-1 ring-line/70"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-5 space-y-6">
                {job.roles.map((role) => (
                  <div key={role.title + role.period}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h4 className="font-semibold text-accent-deep">{role.title}</h4>
                      <span className="font-mono text-xs text-muted">{role.period}</span>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {role.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2 leading-7 text-ink/80">
                          <span aria-hidden className="text-accent">
                            ▸
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
