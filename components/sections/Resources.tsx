"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import clsx from "clsx";
import { useContent } from "@/lib/content/context";
import Icon from "../ui/Icon";
import { Eyebrow, FadeUp, LineReveal } from "../ui/Reveal";

/** Risorse gratuite: contenuti utili leggibili subito, senza download né registrazione. */
export default function Resources() {
  const { resources, site, ui } = useContent();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="risorse" data-scene='{"morph":3,"x":-2.6,"y":0,"scale":0.75,"opacity":0.3}' className="relative z-10 py-24 md:py-32">
      <div className="container-x">
        <Eyebrow>{resources.eyebrow}</Eyebrow>
        <LineReveal
          lines={[resources.title[0], <span key="t" className="text-fg/40">{resources.title[1]}</span>]}
          className="mt-6 text-[11vw] leading-[0.95] font-medium tracking-[-0.05em] md:text-[6vw] xl:text-[80px]"
        />

        <div className="mt-12 grid items-start gap-4 md:mt-16 lg:grid-cols-3">
          {resources.items.map((r, i) => {
            const isOpen = open === i;
            const panelId = `risorsa-${i}`;
            return (
              <FadeUp key={r.title} delay={i * 0.1}>
                <article className={clsx("rounded-card border bg-bg-elev/85 p-6 backdrop-blur-md transition-colors duration-500 md:p-7", isOpen ? "border-accent/40" : "border-line")}>
                  <span className={clsx("flex h-11 w-11 items-center justify-center rounded-full", r.kind === "list" ? "bg-positive/15 text-positive" : "bg-accent/15 text-accent")}>
                    <Icon name={r.kind === "link" ? "data" : "check"} size={20} />
                  </span>
                  <h3 className="mt-6 text-[22px] leading-tight font-medium tracking-[-0.03em]">{r.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{r.body}</p>

                  {r.kind === "list" ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-[14px] text-fg transition-colors hover:border-fg/60"
                      >
                        {isOpen ? ui.close : r.cta}
                        <span className={clsx("transition-transform duration-300", isOpen && "rotate-45")}>
                          <Icon name="plus" size={16} />
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <ol className="mt-6 grid gap-3 border-t border-line pt-6">
                              {r.items?.map((it, k) => (
                                <li key={it} className="flex items-start gap-3 text-[14px] leading-snug text-fg/90">
                                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent/40 font-mono text-[10px] text-accent">{k + 1}</span>
                                  <span className="pt-0.5">{it}</span>
                                </li>
                              ))}
                            </ol>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <a
                      href={site.booking}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-accent bg-accent px-5 text-[14px] font-medium text-accent-ink transition-colors hover:bg-[#141416] hover:text-[#f8f8f8]"
                    >
                      {r.cta}
                      <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden><path d="M1 7h12m0 0L7.5 1.5M13 7l-5.5 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </a>
                  )}
                </article>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
