import { fallbackLocale, isLocale, type Locale } from "./config";

/**
 * Escolhe o idioma a partir do cabeçalho Accept-Language
 * (ex.: "pt-BR,pt;q=0.9,en;q=0.8"). Compara só o idioma principal,
 * então "pt-PT" também conta como "pt".
 */
export function negotiateLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return fallbackLocale;

  const ranked = acceptLanguage
    .split(",")
    .map((entry, index) => {
      const [tag, ...params] = entry.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const weight = q ? Number.parseFloat(q.slice(2)) : 1;
      return { lang: tag.trim().toLowerCase().split("-")[0], weight: Number.isNaN(weight) ? 0 : weight, index };
    })
    .filter((entry) => entry.lang && entry.weight > 0)
    .sort((a, b) => b.weight - a.weight || a.index - b.index);

  const match = ranked.find((entry) => isLocale(entry.lang))?.lang;
  return isLocale(match) ? match : fallbackLocale;
}
