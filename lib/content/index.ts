import { it } from "./it";
import { en } from "./en";
import { ro } from "./ro";
import { de } from "./de";

export type { CaseStudy, InterestKey, Phase, Resource } from "./types";

/** Forma comune a tutte le lingue: quella dell'italiano (lingua di riferimento). */
export type Content = typeof it;

export const LANGS = ["it", "en", "ro", "de"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "it";

export const isLang = (x: string): x is Lang => (LANGS as readonly string[]).includes(x);

const ALL: Record<Lang, Content> = { it, en, ro, de };

export function getContent(lang: Lang): Content {
  return ALL[lang];
}

/** Indirizzo pubblico di una lingua: l'italiano resta sulla radice, le altre su /en, /ro, /de. */
export const pathFor = (lang: Lang): string => (lang === DEFAULT_LANG ? "/" : `/${lang}`);

/** Etichette del selettore lingua (sempre nella propria lingua). */
export const LANG_LABELS: Record<Lang, string> = { it: "Italiano", en: "English", ro: "Română", de: "Deutsch" };
