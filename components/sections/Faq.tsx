"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import clsx from "clsx";
import { useContent } from "@/lib/content/context";
import { Eyebrow, FadeUp, LineReveal } from "../ui/Reveal";

export default function Faq() {
  const { faq: c } = useContent();
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section id="faq" data-scene='{"morph":3,"x":-2.6,"y":0,"scale":0.8,"opacity":0.3}' className="relative z-10 py-28 md:py-40">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
        <div>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <LineReveal
            lines={[c.title[0], <span key="t" className="text-fg/40">{c.title[1]}</span>]}
            className="mt-6 text-[11vw] leading-[0.95] font-medium tracking-[-0.05em] md:text-[6vw] lg:text-[4.4vw] xl:text-[64px]"
          />
        </div>

        <FadeUp>
          <ul className="border-t border-line">
            {c.items.map((it, i) => {
              const isOpen = open === i;
              return (
                <li key={i} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${uid}-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
                    >
                      <span className={clsx("text-[18px] font-medium tracking-[-0.02em] transition-colors md:text-[22px]", isOpen ? "text-fg" : "text-fg/75 group-hover:text-fg")}>
                        {it.q}
                      </span>
                      <span className={clsx("relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500", isOpen ? "rotate-45 border-accent bg-accent text-accent-ink" : "border-line-strong")}>
                        <span className="absolute h-px w-3.5 bg-current" />
                        <span className="absolute h-3.5 w-px bg-current" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`${uid}-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[60ch] pb-7 text-[16px] leading-relaxed text-muted">{it.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </FadeUp>
      </div>
    </section>
  );
}
