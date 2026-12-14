import type { Site } from "@/content";

export function Footer({ site }: { site: Site }) {
  return (
    <footer className="border-t border-line/60">
      <div className="mx-auto flex max-w-3xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{site.ui.footer(site.name)}</p>
        <p>© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
