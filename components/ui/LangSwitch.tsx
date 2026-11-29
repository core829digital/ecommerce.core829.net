"use client";

import clsx from "clsx";
import { useEffect, useRef } from "react";
import { LANG_LABELS, LANGS, pathFor } from "@/lib/content";
import { useContent, useLang } from "@/lib/content/context";

/** Selettore lingua compatto (header): pillola con la lingua attuale, elenco a tendina senza librerie. */
export function LangMenu({ className }: { className?: string }) {
  const lang = useLang();
  const { ui } = useContent();
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current?.open && !ref.current.contains(e.target as Node)) ref.current.open = false;
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  return (
    <details ref={ref} className={clsx("group relative", className)}>
      <summary
        aria-label={`${ui.language}: ${LANG_LABELS[lang]}`}
        className="flex h-11 min-w-11 cursor-pointer list-none items-center justify-center gap-1 rounded-full px-3 font-mono text-[10px] uppercase tracking-[0.08em] text-fg transition-colors hover:bg-fg/[0.14] [&::-webkit-details-marker]:hidden"
      >
        {lang}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className="h-3 w-3 transition-transform group-open:rotate-180">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <ul className="absolute right-0 top-full z-[90] mt-2 min-w-40 overflow-hidden rounded-inner border border-line bg-bg/95 p-1.5 shadow-[0_10px_28px_-16px_rgba(0,0,0,0.6)] backdrop-blur-[18px]">
        {LANGS.map((l) => (
          <li key={l}>
            <a
              href={pathFor(l)}
              hrefLang={l}
              lang={l}
              aria-current={l === lang ? "true" : undefined}
              className={clsx(
                "flex min-h-10 items-center justify-between gap-4 rounded-full px-3 text-[13px] transition-colors hover:bg-fg/[0.08]",
                l === lang ? "text-accent" : "text-fg",
              )}
            >
              {LANG_LABELS[l]}
              <span className="font-mono text-[10px] uppercase text-muted">{l}</span>
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

/** Elenco lingue in riga (menu mobile e footer). */
export function LangRow({ className }: { className?: string }) {
  const lang = useLang();
  const { ui } = useContent();
  return (
    <nav aria-label={ui.language} className={clsx("flex flex-wrap gap-2", className)}>
      {LANGS.map((l) => (
        <a
          key={l}
          href={pathFor(l)}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "true" : undefined}
          className={clsx(
            "inline-flex h-10 items-center rounded-full border px-4 text-[13px] transition-colors",
            l === lang ? "border-accent text-accent" : "border-line text-fg hover:border-fg/50",
          )}
        >
          {LANG_LABELS[l]}
        </a>
      ))}
    </nav>
  );
}
