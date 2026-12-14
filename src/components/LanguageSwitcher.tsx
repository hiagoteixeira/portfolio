"use client";

import type { MouseEvent } from "react";
import { htmlLang, LOCALE_COOKIE, locales, type Locale } from "@/i18n/config";

/**
 * Links PT | EN. Funciona sem JS (são links comuns); com JS, guarda a escolha
 * no cookie — que passa a valer mais que o idioma do navegador — e mantém a
 * seção em que o visitante estava (#hash).
 */
export function LanguageSwitcher({
  current,
  label,
  switchTo,
}: {
  current: Locale;
  label: string;
  switchTo: Record<Locale, string>;
}) {
  function choose(event: MouseEvent<HTMLAnchorElement>, locale: Locale) {
    document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
    event.preventDefault();
    if (locale === current) return;
    window.location.assign(`/${locale}${window.location.hash}`);
  }

  return (
    <div role="group" aria-label={label} className="flex h-9 items-center rounded-full p-0.5 ring-1 ring-line">
      {locales.map((locale) => {
        const active = locale === current;
        return (
          <a
            key={locale}
            href={`/${locale}`}
            hrefLang={htmlLang[locale]}
            lang={htmlLang[locale]}
            onClick={(event) => choose(event, locale)}
            aria-current={active ? "true" : undefined}
            aria-label={switchTo[locale]}
            title={switchTo[locale]}
            className={`grid h-8 place-items-center rounded-full px-2.5 font-mono text-xs uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              active ? "bg-ink text-paper" : "text-ink/70 hover:text-accent-deep"
            }`}
          >
            {locale}
          </a>
        );
      })}
    </div>
  );
}
