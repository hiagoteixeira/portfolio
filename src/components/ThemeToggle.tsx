"use client";

import { MoonIcon, SunIcon } from "./Icons";

/**
 * Alterna entre tema claro e escuro e guarda a escolha no localStorage.
 * O tema inicial é aplicado antes da pintura pelo script em app/layout.tsx.
 * Os dois ícones são renderizados e o CSS mostra o certo, para não haver
 * diferença entre o HTML do servidor e o do navegador.
 */
export function ThemeToggle({ label, title }: { label: string; title: string }) {
  function toggle() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // localStorage indisponível (modo privado etc.): o tema só não é lembrado.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={title}
      className="grid h-9 w-9 place-items-center rounded-full text-ink/70 ring-1 ring-line transition hover:text-accent-deep hover:ring-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <SunIcon className="hidden dark:block" />
      <MoonIcon className="block dark:hidden" />
    </button>
  );
}
