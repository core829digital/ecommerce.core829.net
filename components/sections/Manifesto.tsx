"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { manifesto } from "@/lib/content";

/** Le parole si "accendono" una alla volta seguendo lo scroll. */
export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const words = el.querySelectorAll<HTMLElement>("[data-w]");
      gsap.fromTo(
        words,
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 45%", scrub: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const words = manifesto.split(" ");
  const accent = new Set(["metodo:", "improvvisato.", "opposta."]);

  return (
    <section
      id="metodo"
      data-scene='{"morph":0,"x":0,"y":0,"scale":1.6,"opacity":0.32}'
      className="relative z-10 py-32 md:py-48"
    >
      <div className="container-x">
        <p className="eyebrow mb-10 flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Il nostro punto di vista
        </p>
        <p ref={ref} className="max-w-[22ch] text-[9vw] leading-[1.04] font-medium tracking-[-0.045em] md:text-[6vw] xl:text-[84px]">
          {words.map((w, i) => (
            <span key={i}>
              <span data-w className={accent.has(w) ? "accent-word whitespace-nowrap text-accent" : "whitespace-nowrap"}>
                {w}
              </span>{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
