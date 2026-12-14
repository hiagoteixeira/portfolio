import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line/60">
      <div className="mx-auto flex max-w-3xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          Feito por {site.name} com Next.js e Tailwind CSS.
        </p>
        <p>© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
