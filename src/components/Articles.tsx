import type { Site } from "@/content";
import { htmlLang } from "@/i18n/config";
import { ArrowRightIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

/** Só aparece quando há artigos em content/pt.ts / content/en.ts. */
export function Articles({ site }: { site: Site }) {
  if (site.articles.length === 0) return null;

  const dateFormat = new Intl.DateTimeFormat(htmlLang[site.locale], {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <Section id="artigos" title={site.ui.articles.title} subtitle={site.ui.articles.subtitle}>
      <ul className="divide-y divide-line/70">
        {site.articles.map((article, i) => (
          <li key={article.href}>
            <Reveal delay={i * 60}>
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-6 py-5"
              >
                <div className="min-w-0">
                  <h3 className="font-semibold transition-colors group-hover:text-accent-deep">{article.title}</h3>
                  <p className="mt-1 line-clamp-2 text-ink/75">{article.summary}</p>
                  <time dateTime={article.date} className="mt-2 block font-mono text-xs text-muted">
                    {dateFormat.format(new Date(article.date))}
                  </time>
                </div>
                <ArrowRightIcon className="mt-1 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent-deep" />
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
