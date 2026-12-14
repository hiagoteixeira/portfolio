export const locales = ["pt", "en"] as const;

export type Locale = (typeof locales)[number];

/** Idioma usado quando o navegador não pede nenhum dos idiomas suportados. */
export const fallbackLocale: Locale = "en";

/** Cookie que guarda o idioma escolhido no seletor; vale mais que o navegador. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** Valor do atributo `lang` do <html> e do Intl. */
export const htmlLang: Record<Locale, string> = { pt: "pt-BR", en: "en" };

/** Valor de `og:locale`. */
export const ogLocale: Record<Locale, string> = { pt: "pt_BR", en: "en_US" };

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}
