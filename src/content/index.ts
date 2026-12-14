import type { Locale } from "@/i18n/config";
import { en } from "./en";
import { pt } from "./pt";
import type { Site } from "./types";

const sites: Record<Locale, Site> = { pt, en };

export function getSite(locale: Locale): Site {
  return sites[locale];
}

export type { Project, Site } from "./types";
