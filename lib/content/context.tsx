"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Content, Lang } from "./index";

const Ctx = createContext<{ c: Content; lang: Lang } | null>(null);

/** Rende disponibili ai componenti client i testi della lingua della pagina. */
export function ContentProvider({ c, lang, children }: { c: Content; lang: Lang; children: ReactNode }) {
  return <Ctx.Provider value={{ c, lang }}>{children}</Ctx.Provider>;
}

export function useContent(): Content {
  const v = useContext(Ctx);
  if (!v) throw new Error("useContent: manca ContentProvider");
  return v.c;
}

export function useLang(): Lang {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLang: manca ContentProvider");
  return v.lang;
}
