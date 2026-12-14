import Image from "next/image";
import type { Project, Site } from "@/content";
import { ExternalIcon, GithubIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Projects({ site }: { site: Site }) {
  const { ui } = site;
  const github = site.socials.find((s) => s.icon === "github");

  return (
    <Section
      id="projetos"
      title={ui.projects.title}
      subtitle={
        <>
          {ui.projects.subtitle}
          {github ? (
            <>
              {" "}
              {ui.projects.githubLead}{" "}
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent-deep underline underline-offset-4"
              >
                {ui.projects.githubLink}
              </a>
              .
            </>
          ) : null}
        </>
      }
    >
      <ul className="grid gap-5 sm:grid-cols-2">
        {site.projects.map((project, i) => (
          <li key={project.name} className={i === 0 ? "sm:col-span-2" : undefined}>
            <Reveal delay={(i % 2) * 80} className="h-full">
              <ProjectCard project={project} featured={i === 0} ui={ui} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function ProjectCard({ project, featured, ui }: { project: Project; featured: boolean; ui: Site["ui"] }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-line/70 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/5">
      {project.image ? (
        <div className={`relative overflow-hidden bg-surface-strong ${featured ? "h-48 sm:h-64" : "h-40"}`}>
          <Image
            src={project.image}
            alt={ui.projects.screenshotAlt(project.name)}
            fill
            sizes="(min-width: 640px) 700px, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      ) : (
        <div aria-hidden className="h-1 bg-gradient-to-r from-accent via-accent-deep/60 to-transparent" />
      )}

      <div className="flex flex-1 flex-col p-5">
        {project.context ? (
          <p className="mb-1 font-mono text-xs uppercase tracking-wider text-muted">{project.context}</p>
        ) : null}
        <h3 className="text-lg font-semibold transition-colors group-hover:text-accent-deep">{project.name}</h3>
        <p className="mt-2 flex-1 leading-7 text-ink/80">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label={ui.technologies}>
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-paper px-2.5 py-0.5 font-mono text-xs text-muted ring-1 ring-line/70">
              {tag}
            </li>
          ))}
        </ul>

        {project.repo || project.live ? (
          <div className="mt-5 flex gap-4 text-sm font-medium">
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-ink/75 transition-colors hover:text-accent-deep"
              >
                <GithubIcon width={16} height={16} /> {ui.projects.code}
              </a>
            ) : null}
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-ink/75 transition-colors hover:text-accent-deep"
              >
                <ExternalIcon width={16} height={16} /> {ui.projects.live}
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
