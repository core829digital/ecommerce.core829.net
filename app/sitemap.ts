import type { MetadataRoute } from "next";
import { LANGS, pathFor } from "@/lib/content";

const BASE = "https://ecommerce.core829.net";
const abs = (p: string) => `${BASE}${p === "/" ? "" : p}`;

/** Una voce per lingua, ognuna con le versioni nelle altre lingue (hreflang). */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(LANGS.map((l) => [l, abs(pathFor(l))]));
  return LANGS.map((lang) => ({
    url: abs(pathFor(lang)),
    changeFrequency: "monthly",
    priority: lang === "it" ? 1 : 0.8,
    alternates: { languages },
  }));
}
