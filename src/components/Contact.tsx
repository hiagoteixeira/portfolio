import { site } from "@/content/site";
import { MailIcon, SocialGlyph } from "./Icons";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="scroll-mt-24 py-14 sm:py-16">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-10 text-paper sm:px-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/30 blur-3xl"
          />
          <h2 id="contato-title" className="text-2xl font-bold tracking-tight sm:text-3xl">
            Vamos conversar?
          </h2>
          <p className="mt-3 max-w-md leading-7 text-paper/80">
            Seja uma vaga, um projeto ou só para trocar uma ideia — minha caixa de entrada está aberta.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-[#1b2430] transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper"
            >
              <MailIcon width={16} height={16} />
              {site.email}
            </a>
            {site.socials.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="grid h-10 w-10 place-items-center rounded-full text-paper/80 ring-1 ring-paper/25 transition hover:-translate-y-0.5 hover:text-accent hover:ring-accent"
              >
                <SocialGlyph icon={social.icon} />
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
